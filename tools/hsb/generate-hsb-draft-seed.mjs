import { build } from "esbuild";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "../..");
const temp = await mkdtemp(path.join(tmpdir(), "spark-hsb-seed-"));
const bundle = path.join(temp, "hsbCourse.mjs");
const migrationDir = path.join(root, "supabase/migrations");
const firstTarget = path.join(migrationDir, "20261121090000_human_social_biology_course_draft.sql");
const secondTarget = path.join(migrationDir, "20261121090100_human_social_biology_course_topics.sql");

try {
  await build({
    entryPoints: [path.join(root, "src/humanSocialBiology/data/hsbCourse.js")],
    outfile: bundle,
    bundle: true,
    platform: "node",
    format: "esm",
    logLevel: "silent",
  });
  const { HSB_EXAM_FORMATS, HSB_ID, HSB_SYLLABUS, HSB_2028_SYLLABUS, HSB_TOPICS, hsbLocalStructure } = await import(pathToFileURL(bundle));
  const structure = hsbLocalStructure();
  const flashcards = HSB_TOPICS.reduce((total, topic) => total + (topic.metadata?.lesson?.flashcards?.length || 0), 0);
  const encodeJson = value => Buffer.from(JSON.stringify(value), "utf8").toString("base64");
  const subject = {
    id: HSB_ID,
    name: "CSEC Human and Social Biology",
    short_name: "Human and Social Biology",
    qualification: "CSEC",
    mark: "HSB",
    description: "Understand the human body, heredity, health and the environment through clear lessons, diagrams, investigations and exam practice.",
    capabilities: { study: true, practice: true, flashcards: true, progress: true, paper1: true, paper2: true, adaptive: false, structured: true, labs: true, sba: true },
    routes: {
      study: `/study/${HSB_ID}`,
      practice: `/practice/${HSB_ID}`,
      flashcards: `/dashboard/flashcards/${HSB_ID}`,
      progress: "/dashboard/progress",
    },
    stats: { sections: structure.sections.length, topics: HSB_TOPICS.length, flashcards, suppliedHistoricalPapers: 45, digitizedHistoricalPapers: 45 },
    learning_config: {
      syllabusCode: "CXC 13/G/SYLL 20",
      syllabusUrl: HSB_SYLLABUS,
      amendedSyllabusUrl: HSB_2028_SYLLABUS,
      examFormats: HSB_EXAM_FORMATS,
      releaseStage: "draft-course-verification",
      activationGates: ["historical-archive", "grading-calibration", "simulated-exams", "v2-marking", "visual-sign-off", "staging-validation"],
    },
  };
  const sections = structure.sections.map(section => ({
    section_id: section.id,
    title: section.title,
    description: section.description || "",
    sort_order: section.sortOrder,
    enabled: true,
    metadata: {},
  }));
  const topics = HSB_TOPICS.map(topic => ({
    topic_id: topic.id,
    section_id: topic.sectionId,
    title: topic.title,
    description: topic.description || "",
    sort_order: topic.sortOrder,
    enabled: true,
    metadata: topic.metadata || {},
  }));

  const subjectAndSections = `-- Generated from src/humanSocialBiology/data/hsbCourse.js by tools/hsb/generate-hsb-draft-seed.mjs.
-- The catalog records are available to staging review. This migration keeps HSB disabled and in draft.
begin;

insert into public.spark_subjects (
  id,name,short_name,qualification,mark,description,enabled,status,sort_order,
  implementation,study_view,capabilities,routes,stats,learning_config,manifest_version
)
values (
  '${subject.id}', '${subject.name}', '${subject.short_name}', '${subject.qualification}', '${subject.mark}',
  '${subject.description.replaceAll("'", "''")}', false, 'draft', 54, 'generic', 'study',
  '${JSON.stringify(subject.capabilities)}'::jsonb,
  '${JSON.stringify(subject.routes)}'::jsonb,
  '${JSON.stringify(subject.stats)}'::jsonb,
  '${JSON.stringify(subject.learning_config)}'::jsonb,
  1
)
on conflict (id) do update set
  name=excluded.name, short_name=excluded.short_name, qualification=excluded.qualification,
  mark=excluded.mark, description=excluded.description, enabled=false, status='draft',
  sort_order=excluded.sort_order, implementation=excluded.implementation, study_view=excluded.study_view,
  capabilities=excluded.capabilities, routes=excluded.routes, stats=excluded.stats,
  learning_config=excluded.learning_config,
  manifest_version=greatest(public.spark_subjects.manifest_version,excluded.manifest_version),
  updated_at=now();

with seed as (
  select convert_from(decode('${encodeJson(sections)}','base64'),'UTF8')::jsonb as data
), rows as (
  select * from jsonb_to_recordset((select data from seed)) as row(
    section_id text,title text,description text,sort_order integer,enabled boolean,metadata jsonb
  )
)
insert into public.spark_subject_sections(subject_id,section_id,title,description,sort_order,enabled,metadata)
select '${HSB_ID}',section_id,title,description,sort_order,enabled,metadata from rows
on conflict(subject_id,section_id) do update set
  title=excluded.title,description=excluded.description,sort_order=excluded.sort_order,
  enabled=excluded.enabled,metadata=excluded.metadata,updated_at=now();

commit;
`;

  // Keep the topic payload in its own migration to stay below hosted migration
  // request-size limits. Split on topic boundaries and preserve authored order.
  const midpoint = Math.ceil(topics.length / 2);
  const topicBatches = [topics.slice(0, midpoint), topics.slice(midpoint)];
  const batchedTopicIds = topicBatches.flatMap(batch => batch.map(topic => topic.topic_id));
  const expectedTopicIds = topics.map(topic => topic.topic_id);
  if (batchedTopicIds.length !== expectedTopicIds.length
    || new Set(batchedTopicIds).size !== expectedTopicIds.length
    || expectedTopicIds.some(topicId => !batchedTopicIds.includes(topicId))) {
    throw new Error("Generated HSB topic batches must include every topic exactly once.");
  }
  const topicSql = (batch, index) => `-- Generated from src/humanSocialBiology/data/hsbCourse.js by tools/hsb/generate-hsb-draft-seed.mjs.
-- Topic batch ${index + 1} of 2; the subject remains disabled/draft.
begin;

with seed as (
  select convert_from(decode('${encodeJson(batch)}','base64'),'UTF8')::jsonb as data
), rows as (
  select * from jsonb_to_recordset((select data from seed)) as row(
    topic_id text,section_id text,title text,description text,sort_order integer,enabled boolean,metadata jsonb
  )
)
insert into public.spark_subject_topics(subject_id,topic_id,section_id,title,description,sort_order,enabled,metadata)
select '${HSB_ID}',topic_id,section_id,title,description,sort_order,enabled,metadata from rows
on conflict(subject_id,topic_id) do update set
  section_id=excluded.section_id,title=excluded.title,description=excluded.description,
  sort_order=excluded.sort_order,enabled=excluded.enabled,metadata=excluded.metadata,updated_at=now();

commit;
`;
  await writeFile(firstTarget, subjectAndSections, "utf8");
  await writeFile(secondTarget, topicSql(topicBatches[0], 0), "utf8");
  const thirdTarget = path.join(migrationDir, "20261121090200_human_social_biology_course_topics_2.sql");
  await writeFile(thirdTarget, topicSql(topicBatches[1], 1), "utf8");
  const outputs = await Promise.all([firstTarget, secondTarget, thirdTarget].map(target => readFile(target, "utf8")));
  if (!outputs[0].includes("enabled=false, status='draft'") || !outputs[0].includes(`'${HSB_ID}'`)
    || outputs.slice(1).some(sql => !sql.includes(`'${HSB_ID}'`) || !sql.includes("enabled boolean"))) {
    throw new Error("Generated HSB seed failed its disabled-draft guard.");
  }
  const oversized = outputs.filter(sql => Buffer.byteLength(sql, "utf8") >= 900_000);
  if (oversized.length) throw new Error("A generated HSB migration is too large for a safe hosted migration request.");
  process.stdout.write(`Wrote three draft-only migrations with ${sections.length} sections and ${topics.length} topics; HSB remains disabled/draft.\n`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
