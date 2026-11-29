import {oaLocalStructure} from "../officeAdministration/data/oaCourse";
import {historyLocalStructure} from "../caribbeanHistory/data/historyCourse";
import {geographyLocalStructure} from "../geography/data/geographyCourse";
import {hsbLocalStructure} from "../humanSocialBiology/data/hsbCourse";
import { chemistryLocalStructure } from "../chemistry/data/chemistryCourse";
import {fnhLocalStructure} from "../fnh/data/fnhCourse";
import {pobLocalStructure} from "../principlesOfBusiness/data/pobCourse";
import {poaLocalStructure} from "../principlesOfAccounts/data/poaCourse";
import {SOCIAL_STUDIES_COURSE} from "../socialStudies/data/socialStudiesCourse";
// ============================================================================
// SPARK Generic Subject Learner Shell V2
//
// Loads learner-safe structure for a live database-backed subject.
// Draft and disabled subjects stay protected by the database.
// ============================================================================

const MISSING_OBJECT_CODES = new Set(["PGRST202","42P01","42883"]);

const clean = value => String(value ?? "").trim();
const cleanId = value => clean(value).toLowerCase();

function objectValue(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

export function normalizeGenericSection(row = {}) {
  const id = clean(row.section_id ?? row.id);
  if (!id) return null;
  return {
    id,
    subjectId:cleanId(row.subject_id),
    title:clean(row.title) || id,
    description:clean(row.description),
    sortOrder:Number(row.sort_order ?? row.sortOrder ?? 100),
    enabled:row.enabled !== false,
    metadata:objectValue(row.metadata),
  };
}

export function normalizeGenericTopic(row = {}) {
  const id = clean(row.topic_id ?? row.id);
  if (!id) return null;
  return {
    id,
    subjectId:cleanId(row.subject_id),
    sectionId:clean(row.section_id ?? row.sectionId),
    title:clean(row.title) || id,
    description:clean(row.description),
    sortOrder:Number(row.sort_order ?? row.sortOrder ?? 100),
    enabled:row.enabled !== false,
    metadata:objectValue(row.metadata),
  };
}

export function normalizeGenericActivity(row = {}) {
  const key = clean(row.activity_key ?? row.activityKey);
  if (!key) return null;
  return {
    key,
    subjectId:cleanId(row.subject_id),
    type:clean(row.activity_type ?? row.activityType).toLowerCase(),
    sectionId:clean(row.section_id ?? row.sectionId),
    topicId:clean(row.topic_id ?? row.topicId),
    title:clean(row.title) || key,
    route:clean(row.route),
    evidenceWeight:row.evidence_weight == null ? null : Number(row.evidence_weight),
    enabled:row.enabled !== false,
    metadata:objectValue(row.metadata),
  };
}

export function buildGenericSubjectStructure({
  sections = [],
  topics = [],
  activities = [],
} = {}) {
  const normalizedSections = (sections || [])
    .map(normalizeGenericSection)
    .filter(item => item && item.enabled)
    .sort((a,b) => (a.sortOrder - b.sortOrder) || a.title.localeCompare(b.title));

  const normalizedTopics = (topics || [])
    .map(normalizeGenericTopic)
    .filter(item => item && item.enabled)
    .sort((a,b) => (a.sortOrder - b.sortOrder) || a.title.localeCompare(b.title));

  const normalizedActivities = (activities || [])
    .map(normalizeGenericActivity)
    .filter(item => item && item.enabled)
    .sort((a,b) => a.title.localeCompare(b.title));

  const sectionIds = new Set(normalizedSections.map(section => section.id));
  const grouped = normalizedSections.map(section => ({
    ...section,
    topics:normalizedTopics.filter(topic => topic.sectionId === section.id),
  }));

  const unassignedTopics = normalizedTopics.filter(
    topic => !topic.sectionId || !sectionIds.has(topic.sectionId)
  );

  return {
    sections:grouped,
    topics:normalizedTopics,
    activities:normalizedActivities,
    unassignedTopics,
    sectionCount:grouped.length,
    topicCount:normalizedTopics.length,
  };
}

// Reuse the published Social Studies syllabus and the shared study outline.
// IDs, section order and lesson metadata match existing progress records.
export function socialStudiesLocalStructure(){
  return buildGenericSubjectStructure({
    sections:SOCIAL_STUDIES_COURSE.sections.map((section,index)=>({
      id:section.id,title:section.title,description:section.description,sortOrder:index
    })),
    topics:SOCIAL_STUDIES_COURSE.lessons.map((lesson,index)=>({
      id:lesson.id,sectionId:lesson.sectionId,title:lesson.title,
      description:lesson.introduction,sortOrder:index,
      metadata:{
        objectiveCodes:lesson.objectiveCodes,
        lesson:{
          introduction:lesson.introduction,
          objectives:lesson.objectives,
          sections:lesson.noteSections,
          keyPoints:lesson.keyPoints,
          summary:"Use the Caribbean examples, interactive activity and practice below to apply this lesson."
        }
      }
    }))
  });
}

function structureFromRpc(data) {
  if (!data || typeof data !== "object") return null;
  return buildGenericSubjectStructure({
    sections:Array.isArray(data.sections) ? data.sections : [],
    topics:Array.isArray(data.topics) ? data.topics : [],
    activities:Array.isArray(data.activities) ? data.activities : [],
  });
}

export async function loadGenericSubjectStructure({ supabase, subjectId } = {}) {
  const id = cleanId(subjectId);
  if (id === "human-and-social-biology") return {data:hsbLocalStructure(),error:null,source:"local-hsb"};
  if (id === "geography") return {data:geographyLocalStructure(),error:null,source:"local-geography"};
  if (id === "office-administration") return {data:oaLocalStructure(),error:null,source:"local-oa"};
  if (id === "caribbean-history") return {data:historyLocalStructure(),error:null,source:"local-history"};
  if (id === "principles-of-accounts") return {data:poaLocalStructure(),error:null,source:"local-poa"};
  if (id === "social-studies") {
    return {data:socialStudiesLocalStructure(),error:null,source:"local-social-studies"};
  }
  if (id === "chemistry") {
    return { data:chemistryLocalStructure(), error:null, source:"local-chemistry" };
  }
  if (id === "food-nutrition-and-health") {
    return {data:fnhLocalStructure(),error:null,source:"local-fnh"};
  }
  if (id === "principles-of-business") {
    return {data:pobLocalStructure(),error:null,source:"local-pob"};
  }
  if (!supabase || !id) {
    return { data:buildGenericSubjectStructure(), error:null, skipped:true };
  }

  if (typeof supabase.rpc === "function") {
    try {
      const rpc = await supabase.rpc("spark_get_subject_learning_structure", {
        p_subject_id:id,
      });

      if (!rpc?.error) {
        return {
          data:structureFromRpc(rpc?.data) || buildGenericSubjectStructure(),
          error:null,
          source:"rpc",
          unavailable:rpc?.data == null,
        };
      }

      if (!MISSING_OBJECT_CODES.has(rpc.error.code)) {
        return { data:null, error:rpc.error, source:"rpc" };
      }
    } catch (error) {
      if (!MISSING_OBJECT_CODES.has(error?.code)) {
        return { data:null, error, source:"rpc" };
      }
    }
  }

  try {
    const [sectionsResult, topicsResult, activitiesResult] = await Promise.all([
      supabase.from("spark_subject_sections")
        .select("subject_id,section_id,title,description,sort_order,enabled,metadata")
        .eq("subject_id", id)
        .eq("enabled", true)
        .order("sort_order", { ascending:true })
        .order("title", { ascending:true }),
      supabase.from("spark_subject_topics")
        .select("subject_id,topic_id,section_id,title,description,sort_order,enabled,metadata")
        .eq("subject_id", id)
        .eq("enabled", true)
        .order("sort_order", { ascending:true })
        .order("title", { ascending:true }),
      supabase.from("spark_subject_activity_catalog")
        .select("subject_id,activity_key,activity_type,section_id,topic_id,title,route,evidence_weight,enabled,metadata")
        .eq("subject_id", id)
        .eq("enabled", true),
    ]);

    const error = sectionsResult.error || topicsResult.error || activitiesResult.error || null;
    if (error) return { data:null, error, source:"tables" };

    return {
      data:buildGenericSubjectStructure({
        sections:sectionsResult.data || [],
        topics:topicsResult.data || [],
        activities:activitiesResult.data || [],
      }),
      error:null,
      source:"tables",
    };
  } catch (error) {
    return { data:null, error, source:"tables" };
  }
}
