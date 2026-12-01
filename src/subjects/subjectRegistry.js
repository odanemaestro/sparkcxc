import { GEOGRAPHY_TOPICS } from "../geography/data/geographyCourse";
import { HSB_TOPICS, HSB_UNITS } from "../humanSocialBiology/data/hsbCourse";
import { BIOLOGY_TOPICS, BIOLOGY_UNITS } from "../biology/data/biologyCourse";

export const SPARK_SUBJECT_IDS = Object.freeze({
  MATHEMATICS: "mathematics",
  PHYSICS: "physics",
  INFORMATION_TECHNOLOGY: "information-technology",
  INTEGRATED_SCIENCE: "integrated-science",
  SOCIAL_STUDIES: "social-studies",
  ENGLISH_A: "english-a",
  CHEMISTRY: "chemistry",
  FOOD_NUTRITION_AND_HEALTH: "food-nutrition-and-health",
  PRINCIPLES_OF_BUSINESS: "principles-of-business",
  PRINCIPLES_OF_ACCOUNTS: "principles-of-accounts",
  OFFICE_ADMINISTRATION: "office-administration",
  CARIBBEAN_HISTORY: "caribbean-history",
  GEOGRAPHY: "geography",
  HUMAN_AND_SOCIAL_BIOLOGY: "human-and-social-biology",
  BIOLOGY: "biology",
});

const BASE_SUBJECTS = Object.freeze({
  mathematics: Object.freeze({
    id: "mathematics",
    name: "CSEC Mathematics",
    shortName: "Mathematics",
    qualification: "CSEC",
    mark: "∑",
    description: "Study the full CSEC Mathematics syllabus, practise by topic and sit full examination simulations.",
    enabled: true,
    status: "live",
    sortOrder: 10,
    implementation: "builtin",
    studyView: "lesson",
    routes: Object.freeze({
      study: "/study/mathematics",
      practice: "/practice/mathematics",
      flashcards: "/dashboard/flashcards/mathematics",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: true,
      structured: true,
      labs: false,
      sba: false,
    }),
  }),
  physics: Object.freeze({
    id: "physics",
    name: "CSEC Physics",
    shortName: "Physics",
    qualification: "CSEC",
    mark: "Φ",
    description: "Study the CSEC Physics syllabus with audited lessons and the learning tools released for each section.",
    enabled: false,
    status: "live",
    sortOrder: 20,
    implementation: "builtin",
    studyView: "physics",
    routes: Object.freeze({
      study: "/study/physics",
      practice: "/practice/physics",
      flashcards: "/dashboard/flashcards/physics",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: true,
      sba: false,
    }),
  }),
  englishA: Object.freeze({
    id: "english-a",
    name: "CSEC English A",
    shortName: "English A",
    qualification: "CSEC",
    mark: "EA",
    description: "Build the reading, language, literary and persuasive skills assessed in CSEC English A through syllabus-based lessons, interactive examples, flashcards and full Paper 01 and Paper 02 practice.",
    enabled: true,
    status: "live",
    sortOrder: 50,
    implementation: "generic",
    studyView: "study",
    routes: Object.freeze({
      study: "/study/english-a",
      practice: "/practice/english-a",
      flashcards: "/dashboard/flashcards/english-a",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: false,
      sba: false,
    }),
  }),
  integratedScience: Object.freeze({
    id: "integrated-science",
    name: "CSEC Integrated Science",
    shortName: "Integrated Science",
    qualification: "CSEC",
    mark: "IS",
    description: "Study the full CSEC Integrated Science syllabus with interactive models, diagrams, practical skills and full Paper 01 and Paper 02 practice.",
    enabled: true,
    status: "live",
    sortOrder: 35,
    implementation: "generic",
    studyView: "study",
    routes: Object.freeze({
      study: "/study/integrated-science",
      practice: "/practice/integrated-science",
      flashcards: "/dashboard/flashcards/integrated-science",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: true,
      sba: false,
    }),
  }),
  socialStudies: Object.freeze({
    id: "social-studies",
    name: "CSEC Social Studies",
    shortName: "Social Studies",
    qualification: "CSEC",
    mark: "SS",
    description: "Study the current CSEC Social Studies syllabus through Caribbean-centred lessons, interactive activities, flashcards, research skills and original exam-style practice.",
    enabled: true,
    status: "live",
    sortOrder: 40,
    implementation: "custom",
    studyView: "social-studies",
    routes: Object.freeze({
      study: "/study/social-studies",
      practice: "/practice/social-studies",
      flashcards: "/dashboard/flashcards/social-studies",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: false,
      sba: true,
    }),
  }),  chemistry: Object.freeze({
    id: "chemistry",
    name: "CSEC Chemistry",
    shortName: "Chemistry",
    qualification: "CSEC",
    mark: "CH",
    description: "Study the full CSEC Chemistry syllabus with teacher-style notes, interactive chemistry labs and full Paper 02 practice built from historical CXC patterns.",
    enabled: true,
    status: "live",
    sortOrder: 45,
    implementation: "generic",
    studyView: "study",
    routes: Object.freeze({
      study: "/study/chemistry",
      practice: "/practice/chemistry",
      flashcards: "/dashboard/flashcards/chemistry",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: true,
      sba: true,
    }),
  }),
  foodNutritionAndHealth: Object.freeze({
    id:"food-nutrition-and-health",
    name:"CSEC Food, Nutrition and Health",
    shortName:"Food, Nutrition and Health",
    qualification:"CSEC",
    mark:"FH",
    description:"Learn all seven Food, Nutrition and Health syllabus sections with clear Caribbean examples, interactive food-science activities and practice.",
    enabled:false,
    status:"draft",
    sortOrder:47,
    implementation:"generic",
    studyView:"study",
    routes:Object.freeze({
      study:"/study/food-nutrition-and-health",
      practice:"/practice/food-nutrition-and-health",
      flashcards:"/dashboard/flashcards/food-nutrition-and-health",
      progress:"/dashboard/progress",
    }),
    capabilities:Object.freeze({
      study:true,practice:true,flashcards:true,progress:true,
      paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true,
    }),
  }),
  principlesOfBusiness: Object.freeze({
    id:"principles-of-business",name:"CSEC Principles of Business",shortName:"Principles of Business",
    qualification:"CSEC",mark:"PB",
    description:"Learn the CSEC Principles of Business syllabus through Caribbean business examples, cases, revision and examination practice.",
    enabled:true,status:"live",sortOrder:48,implementation:"generic",studyView:"study",
    routes:Object.freeze({
      study:"/study/principles-of-business",practice:"/practice/principles-of-business",
      flashcards:"/dashboard/flashcards/principles-of-business",progress:"/dashboard/progress"
    }),
    capabilities:Object.freeze({
      study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,
      adaptive:false,structured:true,labs:true,sba:true
    }),
  }),
  principlesOfAccounts: Object.freeze({
    id:"principles-of-accounts",name:"CSEC Principles of Accounts",shortName:"Principles of Accounts",
    qualification:"CSEC",mark:"PA",description:"Learn accounting with worked examples, a connected ledger and cash book, revision and examination practice.",
    enabled:false,status:"draft",sortOrder:49,implementation:"generic",studyView:"study",
    routes:Object.freeze({study:"/study/principles-of-accounts",practice:"/practice/principles-of-accounts",flashcards:"/dashboard/flashcards/principles-of-accounts",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
    stats:Object.freeze({sections:11,topics:33,objectives:106,flashcards:66}),
  }),
  officeAdministration: Object.freeze({
    stats:Object.freeze({sections:11,topics:39,objectives:80,flashcards:119}),
    id:"office-administration", name:"CSEC Office Administration", shortName:"Office Administration",
    qualification:"CSEC",mark:"OA",description:"Understand the modern office, practise office procedures and prepare for CSEC with clear lessons and full examination practice.",
    enabled:true,status:"live",sortOrder:51,implementation:"generic",studyView:"study",
    routes:Object.freeze({study:"/study/office-administration",practice:"/practice/office-administration",flashcards:"/dashboard/flashcards/office-administration",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
  }),
  caribbeanHistory: Object.freeze({
    id:"caribbean-history", name:"CSEC Caribbean History", shortName:"Caribbean History",
    qualification:"CSEC", mark:"CH", description:"Explore Caribbean history through clear lessons, historical sources, timelines and exam practice.",
    enabled:true, status:"live", sortOrder:52, implementation:"generic", studyView:"study",
    routes:Object.freeze({study:"/study/caribbean-history",practice:"/practice/caribbean-history",flashcards:"/dashboard/flashcards/caribbean-history",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
  }),
  geography: Object.freeze({
    id:"geography", name:"CSEC Geography", shortName:"Geography", qualification:"CSEC", mark:"GE",
    description:"Read maps, explore Caribbean landscapes and settlements, and prepare for CSEC through diagrams, fieldwork and exam practice.",
    enabled:true, status:"live", sortOrder:53, implementation:"generic", studyView:"study",
    routes:Object.freeze({study:"/study/geography",practice:"/practice/geography",flashcards:"/dashboard/flashcards/geography",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
    stats:Object.freeze({sections:3,topics:GEOGRAPHY_TOPICS.length,flashcards:GEOGRAPHY_TOPICS.length*2,paper1Items:60,paper2PracticeSets:1}),
  }),
  humanAndSocialBiology: Object.freeze({
    id:"human-and-social-biology", name:"CSEC Human and Social Biology", shortName:"Human and Social Biology",
    qualification:"CSEC", mark:"HSB", description:"Understand the human body, heredity, health and the environment through clear lessons, diagrams, investigations and exam practice.",
    enabled:true, status:"live", sortOrder:54, implementation:"generic", studyView:"study",
    routes:Object.freeze({study:"/study/human-and-social-biology",practice:"/practice/human-and-social-biology",flashcards:"/dashboard/flashcards/human-and-social-biology",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
    stats:Object.freeze({sections:HSB_UNITS.length,topics:HSB_TOPICS.length,flashcards:HSB_TOPICS.reduce((total,topic)=>total+(topic.metadata.lesson.flashcards?.length||0),0)}),
  }),
  biology: Object.freeze({
    id:"biology", name:"CSEC Biology", shortName:"Biology", qualification:"CSEC", mark:"BI",
    description:"Build a clear understanding of living things, human biology and inheritance through illustrated lessons, practical skills and exam practice.",
    enabled:false, status:"draft", sortOrder:55, implementation:"generic", studyView:"study",
    routes:Object.freeze({study:"/study/biology",practice:"/practice/biology",flashcards:"/dashboard/flashcards/biology",progress:"/dashboard/progress"}),
    capabilities:Object.freeze({study:true,practice:true,flashcards:true,progress:true,paper1:true,paper2:true,adaptive:false,structured:true,labs:true,sba:true}),
    stats:Object.freeze({sections:BIOLOGY_UNITS.length,topics:BIOLOGY_TOPICS.length,flashcards:BIOLOGY_TOPICS.reduce((total,topic)=>total+(topic.metadata.lesson.flashcards?.length||0),0),paper1Items:60,paper2PracticeSets:1,paper032PracticeSets:1}),
  }),
  informationTechnology: Object.freeze({
    id: "information-technology",
    name: "CSEC Information Technology",
    shortName: "Information Technology",
    qualification: "CSEC",
    mark: "IT",
    description: "Study the current CSEC Information Technology syllabus, use interactive SPARK tools and sit full Paper 1 and Paper 2 simulations.",
    enabled: true,
    status: "live",
    sortOrder: 30,
    implementation: "builtin",
    studyView: "information-technology",
    routes: Object.freeze({
      study: "/study/information-technology",
      practice: "/practice/information-technology",
      flashcards: "/dashboard/flashcards/information-technology",
      progress: "/dashboard/progress",
    }),
    capabilities: Object.freeze({
      study: true,
      practice: true,
      flashcards: true,
      progress: true,
      paper1: true,
      paper2: true,
      adaptive: false,
      structured: true,
      labs: true,
      sba: true,
    }),
  }),

});

export function getSparkSubjectRegistry({ physicsEnabled = false, mathematics = {}, physics = {}, informationTechnology = {}, integratedScience = {}, socialStudies = {}, englishA = {}, chemistry = {}, foodNutritionAndHealth = {}, principlesOfBusiness = {} } = {}) {
  const mathematicsSubject = {
    ...BASE_SUBJECTS.mathematics,
    stats: {
      sections: Number(mathematics.sections || 0),
      topics: Number(mathematics.topics || 0),
    },
  };
  const physicsSubject = {
    ...BASE_SUBJECTS.physics,
    enabled: Boolean(physicsEnabled),
    stats: {
      sections: Number(physics.sections || 1),
      topics: Number(physics.topics || 0),
      objectives: Number(physics.objectives || 0),
      mcq: Number(physics.mcq || 0),
      flashcards: Number(physics.flashcards || 565),
    },
  };
  const informationTechnologySubject = {
    ...BASE_SUBJECTS.informationTechnology,
    stats: {
      sections: Number(informationTechnology.sections || 8),
      topics: Number(informationTechnology.topics || 26),
      objectives: Number(informationTechnology.objectives || 63),
      mcq: Number(informationTechnology.mcq || 540),
      flashcards: Number(informationTechnology.flashcards || 115),
    },
  };
  const integratedScienceSubject = {
    ...BASE_SUBJECTS.integratedScience,
    stats: {
      sections: Number(integratedScience.sections || 3),
      topics: Number(integratedScience.topics || 114),
      objectives: Number(integratedScience.objectives || 114),
      paper1Items: Number(integratedScience.paper1Items || 1561),
      paper2Items: Number(integratedScience.paper2Items || 84),
      flashcards: Number(integratedScience.flashcards || 0),
    },
  };
  const englishASubject = {
    ...BASE_SUBJECTS.englishA,
    stats: {
      sections: Number(englishA.sections || 3),
      topics: Number(englishA.topics || 29),
      paper1Items: Number(englishA.paper1Items || 60),
      paper2PracticeSets: Number(englishA.paper2PracticeSets || 6),
      paper2HistoricalSources: Number(englishA.paper2HistoricalSources || 30),
      sourcePapers: Number(englishA.sourcePapers || 54),
      flashcards: Number(englishA.flashcards || 145),
    },
  };
  const chemistrySubject = {
    ...BASE_SUBJECTS.chemistry,
    stats: {
      sections: Number(chemistry.sections || 3),
      topics: Number(chemistry.topics || 21),
      objectives: Number(chemistry.objectives || 119),
      paper2HistoricalPapers: Number(chemistry.paper2HistoricalPapers || 28),
      paper2PracticeSets: Number(chemistry.paper2PracticeSets || 6),
      flashcards: Number(chemistry.flashcards || 0),
    },
  };
  const socialStudiesSubject = {
    ...BASE_SUBJECTS.socialStudies,
    stats: {
      sections: Number(socialStudies.sections || 4),
      topics: Number(socialStudies.topics || 39),
      objectives: Number(socialStudies.objectives || 84),
      mcq: Number(socialStudies.mcq || 156),
      paper1Items: Number(socialStudies.paper1Items || 60),
      shortAnswer: Number(socialStudies.shortAnswer || 152),
      paper2StructuredMarks: Number(socialStudies.paper2StructuredMarks || 56),
      paper2EssayMarks: Number(socialStudies.paper2EssayMarks || 44),
      paper2Sets: Number(socialStudies.paper2Sets || 3),
      sbaRubricMarks: Number(socialStudies.sbaRubricMarks || 40),
      flashcards: Number(socialStudies.flashcards || 342),
    },
  };
  const foodNutritionAndHealthSubject={
    ...BASE_SUBJECTS.foodNutritionAndHealth,
    stats:{
      sections:Number(foodNutritionAndHealth.sections||7),
      topics:Number(foodNutritionAndHealth.topics||25),
      objectives:Number(foodNutritionAndHealth.objectives||87),
      flashcards:Number(foodNutritionAndHealth.flashcards||87),
    },
  };
  const pobSubject={
    ...BASE_SUBJECTS.principlesOfBusiness,
    stats:{
      sections:Number(principlesOfBusiness.sections||10),
      topics:Number(principlesOfBusiness.topics||42),
      objectives:Number(principlesOfBusiness.objectives||119),
      flashcards:Number(principlesOfBusiness.flashcards||119)
    }
  };
  return Object.freeze([mathematicsSubject, physicsSubject, informationTechnologySubject, integratedScienceSubject, socialStudiesSubject, chemistrySubject, foodNutritionAndHealthSubject, pobSubject, BASE_SUBJECTS.principlesOfAccounts, englishASubject, BASE_SUBJECTS.officeAdministration, BASE_SUBJECTS.caribbeanHistory, BASE_SUBJECTS.geography, BASE_SUBJECTS.humanAndSocialBiology, BASE_SUBJECTS.biology]);
}

export function enabledSparkSubjects(subjects) {
  return (subjects || []).filter(subject => subject.enabled !== false);
}

export function subjectsForCapability(subjects, capability) {
  return enabledSparkSubjects(subjects).filter(subject => Boolean(subject.capabilities?.[capability]));
}

export function subjectsForEnrollmentIds(subjects, subjectIds = [], options = {}) {
  const wanted = new Set((subjectIds || []).map(id => String(id || "").trim().toLowerCase()).filter(Boolean));
  if (!wanted.size) return [];

  const allowUnknown = options.allowUnknown !== false;
  const known = new Map((subjects || []).map(subject => [String(subject?.id || "").toLowerCase(), subject]));

  return [...wanted].map(id => {
    const subject = known.get(id);
    if (subject) return subject;
    if (!allowUnknown) return null;

    const label = id
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, character => character.toUpperCase());

    return {
      id,
      name: label,
      shortName: label,
      qualification: "CSEC",
      mark: label.slice(0, 1) || "•",
      description: "Continue learning and track your progress in this subject.",
      enabled: true,
      status: "live",
      sortOrder: 100,
      implementation: "generic",
      studyView: "study",
      routes: { progress: "/dashboard/progress" },
      capabilities: { progress: true },
      stats: {},
      discoveredFromEnrollment: true,
    };
  }).filter(Boolean);
}
export function getSparkSubject(subjects, subjectId) {
  return (subjects || []).find(subject => subject.id === subjectId) || null;
}
