const fs = require("fs");
const path = require("path");

const app = fs.readFileSync(path.join(__dirname, "App.js"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "aboutSparkV2.css"), "utf8");
const registry = fs.readFileSync(path.join(__dirname, "subjects", "subjectRegistry.js"), "utf8");
const start = app.indexOf("function AboutView(");
const end = app.indexOf("// ─── CONTACT ─", start);
const about = app.slice(start, end);

describe("About SPARK multi-subject update", () => {
  test("About page reads the current live subject registry", () => {
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    expect(about).toContain("const availableSubjects = catalogLoaded && catalogAvailable");
    expect(app).toContain("<AboutView subjects={runtimeSparkSubjects} catalogLoaded={appCatalogLoaded} catalogAvailable={appCatalogAvailable}");
    expect(about).toContain("subject.capabilities?.study !== false");
    expect(about).toContain("availableSubjects.length");
    expect(about).toContain("spark-about-subject-list");
    expect(about).toContain("subjectNames.map(subject =>");
    expect(registry).toContain('INTEGRATED_SCIENCE: "integrated-science"');
    expect(registry).toContain('ENGLISH_A: "english-a"');
    expect(registry).toContain('PRINCIPLES_OF_BUSINESS: "principles-of-business"');
    expect(registry).toContain('PRINCIPLES_OF_ACCOUNTS: "principles-of-accounts"');
  });

  test("live catalogue overrides outdated local draft flags and updates automatically", () => {
    const {getSparkSubjectRegistry} = require("./subjects/subjectRegistry");
    const {runtimeSubjectCatalog} = require("./subjects/subjectCatalog");
    const base = getSparkSubjectRegistry({physicsEnabled:true});
    expect(base.find(subject=>subject.id==="office-administration")).toMatchObject({enabled:true,status:"live"});
    // Keep this catalogue fixture before the newer course launches.
    const productionRows = base.filter(subject=>!["office-administration", "caribbean-history", "geography", "human-and-social-biology", "biology"].includes(subject.id)).map(subject => ({
      id: subject.id, name: subject.name, short_name: subject.shortName,
      enabled: true, status: "live", sort_order: subject.sortOrder,
      capabilities: subject.capabilities,
    }));
    const live = runtimeSubjectCatalog(base,productionRows,{catalogAvailable:true})
      .filter(subject => subject.enabled && subject.status === "live" && subject.capabilities?.study !== false);
    expect(live).toHaveLength(10);
    expect(live.map(x => x.id)).toEqual(expect.arrayContaining([
      "food-nutrition-and-health", "principles-of-accounts"
    ]));
    expect(live.map(subject=>subject.id)).not.toContain("office-administration");
    expect(live.map(subject=>subject.id)).not.toContain("caribbean-history");
    expect(live.map(subject=>subject.id)).not.toContain("geography");
    const office=base.find(subject=>subject.id==="office-administration");
    const afterOfficePublish=runtimeSubjectCatalog(base,[...productionRows,{
      id:office.id,name:office.name,short_name:office.shortName,enabled:true,status:"live",
      sort_order:office.sortOrder,capabilities:office.capabilities,
    }],{catalogAvailable:true}).filter(subject=>subject.enabled&&subject.status==="live"&&subject.capabilities?.study!==false);
    expect(afterOfficePublish).toHaveLength(live.length+1);
    expect(afterOfficePublish.map(subject=>subject.id)).toContain("office-administration");
    const afterUnpublish = productionRows.map(row =>
      row.id === "principles-of-accounts" ? {...row,enabled:false,status:"draft"} : row
    );
    const revised = runtimeSubjectCatalog(base,afterUnpublish,{catalogAvailable:true})
      .filter(subject => subject.enabled && subject.status === "live" && subject.capabilities?.study !== false);
    expect(revised).toHaveLength(9);
    expect(about).toContain("const availableSubjects = catalogLoaded && catalogAvailable");
    expect(about).toContain("subject.status === \"live\"");
    expect(about).toContain("availableSubjects.length : \"—\"");
    expect(about).not.toContain("const registeredSubjects = SPARK_SUBJECTS");
    expect(about).not.toContain("<strong>8 of 10</strong>");
  });

  test("reflects SPARK's evolution without Mathematics-only facts or misleading claims", () => {
    for(const phrase of [
      "It began with Mathematics", "multi-subject learning platform",
      "Paper 1 &amp; 2", "Study Circles", "Caribbean",
      "flashcards", "interactive activities", "exam simulations",
      "unverified written answers", "One dashboard"
    ]) expect(about).toContain(phrase);
    for(const outdated of [
      "39%", "Regional CSEC Mathematics pass rate",
      "Syllabus topics at launch", "totalTopics",
      "past papers from 2000 to 2026", "Every practice question is written from scratch",
      "Every lesson maps to a specific objective",
      "No copyright issues"
    ]) expect(about).not.toContain(outdated);
    expect(about).toContain("independent Caribbean education platform");
    expect(about).toContain("not official CXC examination results");
  });

  test("describes all three groups and their existing features", () => {
    for(const phrase of ["Students", "Parents", "Tutors",
      "linked accounts", "subject progress", "Manage", "subject tutors",
      "suggested next steps"]) {
      if(phrase==="Manage") continue;
      expect(about).toMatch(new RegExp(phrase, "i"));
    }
    expect(about).toContain("manage your availability");
    expect(about).toContain("subject tutors");
  });

  test("preserves working routes and role-aware CTAs", () => {
    expect(about).toContain('setView(user ? "dashboard" : "auth")');
    expect(about).toContain('setView("how-it-works")');
    expect(about).toContain("<Footer setView={setView}");
    expect(about).toContain('aria-labelledby="spark-about-why"');
    expect(about).toContain('aria-labelledby="spark-about-subjects-title"');
    expect(about).toContain('aria-labelledby="spark-about-people-title"');
  });

  test("layouts reflow on tablet and mobile", () => {
    expect(app).toContain('import "./aboutSparkV2.css";');
    expect(css).toContain(".spark-about-intro");
    expect(css).toContain(".spark-about-principles-grid");
    expect(css).toContain(".spark-about-audience-grid");
    expect(css).toContain("@media (max-width: 850px)");
    expect(css).toContain("@media (max-width: 620px)");
  });
});

