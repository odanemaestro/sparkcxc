-- Generated from src/humanSocialBiology/data/hsbCourse.js by tools/hsb/generate-hsb-draft-seed.mjs.
-- The catalog records are available to staging review. This migration keeps HSB disabled and in draft.
begin;

insert into public.spark_subjects (
  id,name,short_name,qualification,mark,description,enabled,status,sort_order,
  implementation,study_view,capabilities,routes,stats,learning_config,manifest_version
)
values (
  'human-and-social-biology', 'CSEC Human and Social Biology', 'Human and Social Biology', 'CSEC', 'HSB',
  'Understand the human body, heredity, health and the environment through clear lessons, diagrams, investigations and exam practice.', false, 'draft', 54, 'generic', 'study',
  '{"study":true,"practice":true,"flashcards":true,"progress":true,"paper1":true,"paper2":true,"adaptive":false,"structured":true,"labs":true,"sba":true}'::jsonb,
  '{"study":"/study/human-and-social-biology","practice":"/practice/human-and-social-biology","flashcards":"/dashboard/flashcards/human-and-social-biology","progress":"/dashboard/progress"}'::jsonb,
  '{"sections":12,"topics":87,"flashcards":325,"suppliedHistoricalPapers":45,"digitizedHistoricalPapers":45}'::jsonb,
  '{"syllabusCode":"CXC 13/G/SYLL 20","syllabusUrl":"https://www.cxc.org/wp-content/uploads/2018/11/CSEC-HUMAN-AND-SOCIAL-BIOLOGY-SYLLABUS-Updated-July-2025.pdf","amendedSyllabusUrl":"https://www.cxc.org/syllabus-downloads/","examFormats":{"historicalBeforeMay2011":{"paper1":{"minutes":75,"questions":60,"marks":60},"paper2":{"minutes":120,"availableQuestions":14,"requiredQuestions":12,"marks":140,"instructions":"Answer all ten questions in Section A and any two of the four questions in Section B."}},"current":{"firstSitting":"May/June 2022","lastSitting":"January 2028","syllabusUrl":"https://www.cxc.org/wp-content/uploads/2018/11/CSEC-HUMAN-AND-SOCIAL-BIOLOGY-SYLLABUS-Updated-July-2025.pdf","paper1":{"minutes":75,"questions":60,"marks":60},"paper2":{"minutes":120,"questions":6,"marks":90,"sections":[4,2]},"sba":{"marks":40,"weighting":20},"paper032":{"minutes":75,"marks":40,"weighting":20},"instructions":"Paper 1 has 60 multiple-choice questions. Paper 2 has four structured questions and two structured essay questions. All six are compulsory. School candidates complete the SBA where eligible. Private candidates use Paper 032, and first-time January candidates must take Paper 032."},"from2028":{"firstSitting":"May/June 2028","syllabusUrl":"https://www.cxc.org/syllabus-downloads/","paper1":{"minutes":75,"questions":60,"marks":60,"questionsPerModule":20},"paper2":{"minutes":120,"questions":6,"marks":90,"sections":[2,2,2]},"paper032":{"minutes":75,"weighting":20},"modular":[{"modules":1,"paper1Minutes":25,"paper1Questions":20,"paper2Minutes":40,"paper2Questions":2},{"modules":2,"paper1Minutes":50,"paper1Questions":40,"paper2Minutes":80,"paper2Questions":4}],"instructions":"The regular examination covers three modules. Paper 1 has 20 questions per module, and Paper 2 has two compulsory questions per module. All candidates take the alternate Paper 032 at their first sitting. One-module and two-module sittings have shorter papers."}},"releaseStage":"draft-course-verification","activationGates":["historical-archive","grading-calibration","simulated-exams","v2-marking","visual-sign-off","staging-validation"]}'::jsonb,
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
  select convert_from(decode('W3sic2VjdGlvbl9pZCI6ImhzYi1jZWxscy1hbmQtZWNvbG9neSIsInRpdGxlIjoiQ2VsbHMsIE9yZ2FuaXNtcyBhbmQgRWNvbG9neSIsImRlc2NyaXB0aW9uIjoiIiwic29ydF9vcmRlciI6MCwiZW5hYmxlZCI6dHJ1ZSwibWV0YWRhdGEiOnt9fSx7InNlY3Rpb25faWQiOiJoc2ItbnV0cml0aW9uIiwidGl0bGUiOiJOdXRyaXRpb24gYW5kIERpZ2VzdGlvbiIsImRlc2NyaXB0aW9uIjoiIiwic29ydF9vcmRlciI6MSwiZW5hYmxlZCI6dHJ1ZSwibWV0YWRhdGEiOnt9fSx7InNlY3Rpb25faWQiOiJoc2ItcmVzcGlyYXRpb24iLCJ0aXRsZSI6IkJyZWF0aGluZyBhbmQgUmVzcGlyYXRpb24iLCJkZXNjcmlwdGlvbiI6IiIsInNvcnRfb3JkZXIiOjIsImVuYWJsZWQiOnRydWUsIm1ldGFkYXRhIjp7fX0seyJzZWN0aW9uX2lkIjoiaHNiLWNpcmN1bGF0aW9uIiwidGl0bGUiOiJCbG9vZCBhbmQgQ2lyY3VsYXRpb24iLCJkZXNjcmlwdGlvbiI6IiIsInNvcnRfb3JkZXIiOjMsImVuYWJsZWQiOnRydWUsIm1ldGFkYXRhIjp7fX0seyJzZWN0aW9uX2lkIjoiaHNiLW1vdmVtZW50IiwidGl0bGUiOiJUaGUgU2tlbGV0b24gYW5kIE1vdmVtZW50IiwiZGVzY3JpcHRpb24iOiIiLCJzb3J0X29yZGVyIjo0LCJlbmFibGVkIjp0cnVlLCJtZXRhZGF0YSI6e319LHsic2VjdGlvbl9pZCI6ImhzYi1ob21lb3N0YXNpcyIsInRpdGxlIjoiRXhjcmV0aW9uIGFuZCBIb21lb3N0YXNpcyIsImRlc2NyaXB0aW9uIjoiIiwic29ydF9vcmRlciI6NSwiZW5hYmxlZCI6dHJ1ZSwibWV0YWRhdGEiOnt9fSx7InNlY3Rpb25faWQiOiJoc2ItY29vcmRpbmF0aW9uIiwidGl0bGUiOiJDb29yZGluYXRpb24gYW5kIHRoZSBTZW5zZXMiLCJkZXNjcmlwdGlvbiI6IiIsInNvcnRfb3JkZXIiOjYsImVuYWJsZWQiOnRydWUsIm1ldGFkYXRhIjp7fX0seyJzZWN0aW9uX2lkIjoiaHNiLXJlcHJvZHVjdGlvbiIsInRpdGxlIjoiSHVtYW4gUmVwcm9kdWN0aW9uIiwiZGVzY3JpcHRpb24iOiIiLCJzb3J0X29yZGVyIjo3LCJlbmFibGVkIjp0cnVlLCJtZXRhZGF0YSI6e319LHsic2VjdGlvbl9pZCI6ImhzYi1oZXJlZGl0eSIsInRpdGxlIjoiSGVyZWRpdHkgYW5kIFZhcmlhdGlvbiIsImRlc2NyaXB0aW9uIjoiIiwic29ydF9vcmRlciI6OCwiZW5hYmxlZCI6dHJ1ZSwibWV0YWRhdGEiOnt9fSx7InNlY3Rpb25faWQiOiJoc2ItaGVhbHRoIiwidGl0bGUiOiJIZWFsdGgsIERpc2Vhc2UgYW5kIEltbXVuaXR5IiwiZGVzY3JpcHRpb24iOiIiLCJzb3J0X29yZGVyIjo5LCJlbmFibGVkIjp0cnVlLCJtZXRhZGF0YSI6e319LHsic2VjdGlvbl9pZCI6ImhzYi1lbnZpcm9ubWVudCIsInRpdGxlIjoiSGVhbHRoIGFuZCB0aGUgRW52aXJvbm1lbnQiLCJkZXNjcmlwdGlvbiI6IiIsInNvcnRfb3JkZXIiOjEwLCJlbmFibGVkIjp0cnVlLCJtZXRhZGF0YSI6e319LHsic2VjdGlvbl9pZCI6ImhzYi1pbnZlc3RpZ2F0aW9ucyIsInRpdGxlIjoiUmVzZWFyY2gsIERhdGEgU2tpbGxzIGFuZCBTQkEiLCJkZXNjcmlwdGlvbiI6IiIsInNvcnRfb3JkZXIiOjExLCJlbmFibGVkIjp0cnVlLCJtZXRhZGF0YSI6e319XQ==','base64'),'UTF8')::jsonb as data
), rows as (
  select * from jsonb_to_recordset((select data from seed)) as row(
    section_id text,title text,description text,sort_order integer,enabled boolean,metadata jsonb
  )
)
insert into public.spark_subject_sections(subject_id,section_id,title,description,sort_order,enabled,metadata)
select 'human-and-social-biology',section_id,title,description,sort_order,enabled,metadata from rows
on conflict(subject_id,section_id) do update set
  title=excluded.title,description=excluded.description,sort_order=excluded.sort_order,
  enabled=excluded.enabled,metadata=excluded.metadata,updated_at=now();

commit;
