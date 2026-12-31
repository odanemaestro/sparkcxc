import {PGlite} from "@electric-sql/pglite";
import {createHash} from "node:crypto";
import fs from "node:fs";
/**
 * Loads the V2 rubric registry exactly as the committed migrations build it,
 * in an in-memory Postgres. Criterion and paper hashes are computed with the
 * same jsonb::text serialisation the production triggers use.
 */
const prelude=`create schema auth;create table auth.users(id uuid primary key);
 create role anon;create role authenticated;create role service_role bypassrls;
 create function auth.uid() returns uuid language sql stable as
 $$select nullif(current_setting('test.user_id',true),'')::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as
 $$select jsonb_build_object('role',current_setting('test.jwt_role',true))$$;
 grant usage on schema auth,public to anon,authenticated,service_role;
 grant execute on function auth.uid(),auth.jwt() to anon,authenticated,service_role;`;

// Production-only infrastructure (vault/cron scheduling, notifications) is
// excluded: PGlite has no pg_cron or vault and it does not touch rubrics.
const excluded=new Set([
 "20261019193000_marking_v2_vault_scheduled_worker.sql",
 // Retirement describes verified production approvals and is replayed separately
 // by tests after their isolated staging rubrics reach the same state.
 "20261025035500_v2_retire_legacy_poa_specimen_draft.sql"
]);
const accountsCourseMigration="20261021090000_principles_of_accounts_course_draft.sql";

/**
 * The Accounts course migration also seeds two private draft rubrics. The
 * isolated examiner registry has no public course/catalogue tables, so replay
 * only these exact standalone statements from that immutable migration. This
 * uses the real committed JSONB source records, rather than a second fixture
 * seed that could drift from the database migration.
 */
export function registryMigrationSql(name,sql){
 if(name!==accountsCourseMigration)return sql;
 const inserts=sql.split(/\r?\n/).filter(line=>line.startsWith("insert into spark_grading_private.rubrics_v2("));
 if(inserts.length!==2||inserts.some(line=>!line.includes("values ('principles-of-accounts',")||
    !line.endsWith(" on conflict(subject_id,rubric_version,paper_id) do nothing;"))||
    !inserts.some(line=>line.includes("'POA-ORIGINAL-02-01'"))||
    !inserts.some(line=>line.includes("'poa-specimen-2-2017'")))
  throw new Error("Accounts migration must contain its two standalone canonical rubric inserts");
 return inserts.join("\n");
}
export function registryMigrations(dir="supabase/migrations"){
 return fs.readdirSync(dir).filter(name=>!excluded.has(name)&&(
  /^20261005(043000|120000)_exam_attempt/.test(name)||
  name===accountsCourseMigration||
  name==="20261122040327_hsb_p2_exact_answer_rubrics.sql"||
  name==="20261128143000_hsb_p2_rubric_source_metadata.sql"||
  name==="20261128190000_hsb_p2_2007_june_symptom_rule.sql"||
  name==="20261128200000_hsb_p2_2021_may_birth_table_rule.sql"||
  name==="20261128210000_hsb_p2_2021_may_water_steps_table_rule.sql"||
  name==="20261128220000_hsb_p2_static_fields_rule_batch.sql"||
  name==="20261128230000_hsb_p2_structured_word_list_rules.sql"||
  name==="20261128240000_hsb_p2_inspiration_and_nervous_system_tables.sql"||
  name==="20261128250000_hsb_p2_2017_blood_table_rule.sql"||
  name==="20261128260000_hsb_p2_drug_and_sewage_fields.sql"||
  name==="20261128270000_hsb_p2_2018_reproductive_table_rule.sql"||
  name==="20261128280000_hsb_p2_2025_january_water_cycle_rule.sql"||
  name==="20261128290000_hsb_p2_structured_fields_batch.sql"||
  name==="20261128293000_hsb_p2_current_paper_suggestions.sql"||
  name==="20261128300000_hsb_p2_2008_equations_and_cells.sql"||
  name==="20261128310000_hsb_p2_2023_2024_health_fields.sql"||
  name==="20261128320000_hsb_p2_2009_fixed_fields_batch.sql"||
  name==="20261128330000_hsb_p2_2009_heart_and_homeostasis.sql"||
  (name>="20261018" && /(marking_v2|v2_)/.test(name)))).sort();
}

export async function openRegistry({extraSql=[]}={}){
 const db=new PGlite();
 await db.exec(prelude);
 for(const name of registryMigrations())
  await db.exec(registryMigrationSql(name,fs.readFileSync("supabase/migrations/"+name,"utf8")));
 for(const sql of extraSql)await db.exec(sql);
 return db;
}

export async function loadRubrics(db){
 const {rows}=await db.query(`select subject_id,paper_id,rubric_version,
  expected_total_marks,source_sha256,criteria,
  (select jsonb_agg(jsonb_build_object('id',c->>'id',
    'sha',encode(sha256(convert_to(c::text,'UTF8')),'hex')) order by o)
   from jsonb_array_elements(criteria) with ordinality x(c,o)) hashes
  from spark_grading_private.rubrics_v2 r
  -- Rehearse the proposed source for these five papers. The old versions
  -- remain in the registry for existing jobs and the immutable audit trail.
  where not exists (
    select 1 from spark_grading_private.rubrics_v2 newer
    where newer.subject_id=r.subject_id and newer.paper_id=r.paper_id and (
      (r.subject_id='food-nutrition-and-health' and r.rubric_version='source-scheme-draft-v2'
        and newer.rubric_version='fnh-four-mix-v2-2026-12-30') or
      (r.subject_id='office-administration' and r.rubric_version='oa-source-rubric-v2-2026-10-26'
        and newer.rubric_version='oa-worker-v2-2026-12-30')
    )
  ) order by subject_id,paper_id`);
 return rows.map(r=>({...r,criterionSha:new Map(r.hashes.map(h=>[h.id,h.sha]))}));
}

export const sha256=value=>createHash("sha256").update(value).digest("hex");
