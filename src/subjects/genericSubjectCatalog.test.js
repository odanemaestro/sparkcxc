import {
  buildGenericSubjectStructure,
  loadGenericSubjectStructure,
  normalizeGenericSection,
  normalizeGenericTopic,
} from "./genericSubjectCatalog";

describe("SPARK Generic Subject Catalog V2", () => {
  test("normalizes database section and topic rows", () => {
    expect(normalizeGenericSection({
      subject_id:"chemistry",
      section_id:"a",
      title:"Principles of Chemistry",
      sort_order:10,
    })).toMatchObject({
      id:"a",
      subjectId:"chemistry",
      title:"Principles of Chemistry",
      sortOrder:10,
    });

    expect(normalizeGenericTopic({
      subject_id:"chemistry",
      topic_id:"a1",
      section_id:"a",
      title:"States of matter",
    })).toMatchObject({
      id:"a1",
      sectionId:"a",
      title:"States of matter",
    });
  });

  test("builds a stable section and topic hierarchy", () => {
    const result = buildGenericSubjectStructure({
      sections:[
        {subject_id:"chemistry",section_id:"b",title:"Section B",sort_order:20,enabled:true},
        {subject_id:"chemistry",section_id:"a",title:"Section A",sort_order:10,enabled:true},
      ],
      topics:[
        {subject_id:"chemistry",topic_id:"b1",section_id:"b",title:"B topic",sort_order:10,enabled:true},
        {subject_id:"chemistry",topic_id:"a1",section_id:"a",title:"A topic",sort_order:10,enabled:true},
      ],
    });

    expect(result.sections.map(section => section.id)).toEqual(["a","b"]);
    expect(result.sections[0].topics.map(topic => topic.id)).toEqual(["a1"]);
    expect(result.topicCount).toBe(2);
  });

  test("keeps orphaned topics visible for content quality checks", () => {
    const result = buildGenericSubjectStructure({
      sections:[
        {subject_id:"chemistry",section_id:"a",title:"Section A",enabled:true},
      ],
      topics:[
        {subject_id:"chemistry",topic_id:"x1",section_id:"missing",title:"Needs section",enabled:true},
      ],
    });

    expect(result.unassignedTopics.map(topic => topic.id)).toEqual(["x1"]);
  });

  test("loads only the selected course structure through its local fallback", async () => {
    const courses = [
      ["human-and-social-biology", "local-hsb"],
      ["biology", "local-biology"],
      ["geography", "local-geography"],
      ["office-administration", "local-oa"],
      ["caribbean-history", "local-history"],
      ["principles-of-accounts", "local-poa"],
      ["social-studies", "local-social-studies"],
      ["chemistry", "local-chemistry"],
      ["food-nutrition-and-health", "local-fnh"],
      ["principles-of-business", "local-pob"],
    ];

    const results = await Promise.all(courses.map(([subjectId]) =>
      loadGenericSubjectStructure({ subjectId })
    ));

    results.forEach((result, index) => {
      expect(result.source).toBe(courses[index][1]);
      expect(result.data.sectionCount).toBeGreaterThan(0);
      expect(result.data.topicCount).toBeGreaterThan(0);
    });
  });
});
