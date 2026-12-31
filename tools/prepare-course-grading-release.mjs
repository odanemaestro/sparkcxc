/**
 * Offline only. Build the candidate, verify both affected subjects and
 * rehearse the coordinated release in disposable PostgreSQL. Never connects
 * to a project. --export is limited to a clean checkout.
 */
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {openRegistry,sha256} from "./v2-registry.mjs";

const run=(...args)=>execFileSync(process.execPath,args,{encoding:"utf8",stdio:["ignore","pipe","inherit"]});
const git=(...args)=>execFileSync("git",args,{encoding:"utf8"}).trim();
const read=p=>fs.readFileSync(p,"utf8");
const json=(dir,name)=>JSON.parse(read(path.join(dir,name+".json")));
const exporting=process.argv.includes("--export");
const commit=git("rev-parse","HEAD");
const clean=()=>assert.equal(git("status","--porcelain","--","src","supabase","tools"),"","Export from a clean checkout");
if(exporting)clean();
fs.mkdirSync(".audit-output",{recursive:true});
const out=fs.mkdtempSync(path.join(".audit-output","grading-release-"));
console.log("Private release checks in",out);
const fnh="food-nutrition-and-health",oa="office-administration";
const food=path.join(out,"fnh");
run("tools/v2-verify-all.mjs","--subject",fnh,"--out",food);
const f=json(food,"summary");
assert.equal(f.rehearsal.released.length,2);
assert.equal(f.bySubject[fnh].verified,48);
for(const id of ["practice-01","practice-02"]){
  console.log(run("tools/test-v2-release-e2e.mjs",food,"--subject",fnh,"--paper",id).trim());
}
const office=path.join(out,"oa");
run("tools/verify-oa-worker.mjs","--out",office);
const o=json(office,"summary");
assert.equal(o.rehearsal.passed,true);
assert.equal(o.criteria,54);
const marker="supabase/functions/_shared/server-marker-v2.mjs";
const digest=sha256(fs.readFileSync(marker));
assert.equal(digest,read("supabase/functions/_shared/server-marker-v2.sha256").trim());
const subjects=[
  [food,fnh,"source-scheme-draft-v2","fnh-four-mix-v2-2026-12-30",2,24,96],
  [office,oa,"oa-source-rubric-v2-2026-10-26","oa-worker-v2-2026-12-30",3,18,90],
];
const report=[];
const quote=s=>"'"+s.replaceAll("'","''")+"'";
const commands=[];
for(const [dir,subject,prior,version,count,parts,total] of subjects){
 const papers=json(dir,"papers"),records=json(dir,"evidence");
 assert.equal(papers.length,count);
 assert.equal(new Set(papers.map(p=>p.paperId)).size,count);
 assert.equal(records.length,count*parts);
 for(const r of [...papers,...records]){
  assert.equal(r.subjectId,subject);
  assert.equal(r.rubricVersion,version);
  assert.equal(r.outcome,"verified");
  assert.equal(r.provenance.bundleSha256,digest);
  assert.equal(r.provenance.gitCommit,commit);
  assert.equal(r.provenance.fixtureSha256,f.provenance.fixtureSha256);
  if(exporting)assert.equal(r.provenance.workingTreeDirty,false);
  assert.equal(r.evidenceSha256,sha256(JSON.stringify({...r,evidenceSha256:undefined})));
 }
 for(const p of papers){
  const group=records.filter(r=>r.paperId===p.paperId);
  assert.equal(group.length,parts);
  assert.equal(p.expectedTotalMarks,total);
  assert.equal(group.reduce((s,r)=>s+r.maxMarks,0),total);
  assert(p.scenarios.length>=9 && p.scenarios.every(t=>t.passed));
  report.push({subject,paper:p.paperId,version,criteria:parts,marks:total,
   cases:group.reduce((s,r)=>s+r.cases.length,0),scenarios:p.scenarios.length});
  const id=quote(p.paperId),where="subject_id="+quote(subject)+" and paper_id="+id;
  // Register through the existing protected functions. Reject evidence that
  // was already registered for a different build, even on a partial retry.
  commands.push(`
select spark_grading_private.register_criterion_verifications_v2(${quote(JSON.stringify(group))}::jsonb);
select spark_grading_private.register_paper_verification_v2(${quote(JSON.stringify(p))}::jsonb);
do $switch$
begin
 if exists(select 1 from spark_grading_private.rubrics_v2 where ${where}
     and active and rubric_version not in (${quote(prior)},${quote(version)}))
 or not exists(select 1 from spark_grading_private.paper_verifications_v2 where ${where}
     and rubric_version=${quote(version)} and source_sha256=${quote(p.sourceSha256)}
     and outcome='verified' and provenance->>'bundleSha256'='${digest}')
 or (select count(*) from spark_grading_private.criterion_verifications_v2 where ${where}
     and rubric_version=${quote(version)} and source_sha256=${quote(p.sourceSha256)}
     and outcome='verified' and provenance->>'bundleSha256'='${digest}') <> ${parts}
 then raise exception 'Unexpected active version or worker evidence for %',${id}; end if;
 update spark_grading_private.rubrics_v2 set active=false
   where ${where} and rubric_version=${quote(prior)} and active;
 perform spark_grading_private.release_verified_rubric_v2(${quote(subject)},${id},${quote(version)});
 if not exists(select 1 from spark_grading_private.rubric_release_status_v2
   where ${where} and rubric_version=${quote(version)} and active and paper_verified and source_hash_matches)
 then raise exception 'Release failed for %',${id}; end if;
end
$switch$;`);
 }
}
const sql=`-- Private evidence for ${commit}. Deploy only with worker ${digest}.
-- Stop worker claims, drain pending jobs and pause new submissions first.
begin;
set local standard_conforming_strings=on;
lock table public.spark_exam_attempts, spark_grading_private.marking_jobs_v2,
 spark_grading_private.rubrics_v2 in share row exclusive mode nowait;
do $guard$
begin
 if exists(select 1 from spark_grading_private.marking_jobs_v2 j
   join public.spark_exam_attempts a on a.id=j.attempt_id
   where a.subject_id in ('food-nutrition-and-health','office-administration')
    and j.status in ('queued','running','retry'))
 then raise exception 'Drain pending marking jobs before switching versions'; end if;
end
$guard$;
${commands.join("\n")}
commit;`;
const db=await openRegistry();
try{
 await db.exec(sql);
 await db.exec(sql);
 const result=await db.query("select count(*) as n from spark_grading_private.rubrics_v2 where active and subject_id in ('food-nutrition-and-health','office-administration')");
 assert.equal(Number(result.rows[0].n),5);
}finally{await db.close();}
assert.equal(git("rev-parse","HEAD"),commit);
assert.equal(sha256(fs.readFileSync(marker)),digest);
if(exporting){
 clean();
 fs.writeFileSync(path.join(out,"activate.sql"),sql);
 fs.copyFileSync(marker,path.join(out,"server-marker-v2.mjs"));
 fs.copyFileSync(marker.replace(".mjs","-checksum.mjs"),path.join(out,"server-marker-v2-checksum.mjs"));
}
const summary={commit,worker:digest,exported:exporting,papers:report};
fs.writeFileSync(path.join(out,"summary.json"),JSON.stringify(summary,null,2));
console.log("Verified 5 papers and 102 criteria. Activation rehearsal and repeat passed.",out);
