import { useEffect, useState } from "react";
import { loadStats } from "./lib/storage";
import { matchPath, useHashRoute } from "./lib/router";
import { DiagramsPage } from "./pages/DiagramsPage";
import { DiagramStudyPage } from "./pages/DiagramStudyPage";
import { DrillPage } from "./pages/DrillPage";
import { FlashcardsPage } from "./pages/FlashcardsPage";
import { HomePage } from "./pages/HomePage";
import { AssessmentHubPage, PalpationHubPage } from "./pages/HubPages";
import { ImagingPage } from "./pages/ImagingPage";
import { MarkingPage } from "./pages/MarkingPage";
import { MatchingPage } from "./pages/MatchingPage";
import { MusclesPage } from "./pages/MusclesPage";
import { NervesPage } from "./pages/NervesPage";
import { PathologiesPage, PathologyDetailPage } from "./pages/PathologiesPage";
import { QuizPage } from "./pages/QuizPage";
import { SkillsPage } from "./pages/SkillsPage";
import { StudyPage } from "./pages/StudyPage";
import type { StatsMap } from "./data/types";

export default function App() {
  const route = useHashRoute();
  const [stats, setStats] = useState<StatsMap>(() => loadStats());
  const [section, setSection] = useState("all");
  const [examOnly, setExamOnly] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path, route.query]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const sync = () => {
      const covered = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      document.documentElement.style.setProperty("--kb", `${covered}px`);
    };
    sync();
    viewport.addEventListener("resize", sync);
    viewport.addEventListener("scroll", sync);
    return () => {
      viewport.removeEventListener("resize", sync);
      viewport.removeEventListener("scroll", sync);
    };
  }, []);

  const study = matchPath(route.path, "/study/:scanId");
  if (study) {
    return <StudyPage key={study.scanId} scanId={study.scanId} stats={stats} onStats={setStats} />;
  }

  if (route.path === "/drill") {
    const drillSection = route.query.get("section") || section;
    const drillExam = route.query.get("exam") !== "0";
    return (
      <DrillPage
        key={`${drillSection}-${drillExam}`}
        section={drillSection}
        examOnly={drillExam}
        stats={stats}
        onStats={setStats}
        onSection={setSection}
      />
    );
  }

  if (route.path === "/imaging") {
    return (
      <ImagingPage
        stats={stats}
        section={section}
        examOnly={examOnly}
        onSection={setSection}
        onExamOnly={setExamOnly}
      />
    );
  }

  if (route.path === "/diagrams") return <DiagramsPage />;

  const diagram = matchPath(route.path, "/diagrams/:diagramId");
  if (diagram) {
    return (
      <DiagramStudyPage
        key={diagram.diagramId}
        diagramId={diagram.diagramId}
        drill={route.query.get("drill") === "1"}
      />
    );
  }

  if (route.path === "/palpation") return <PalpationHubPage />;
  if (route.path === "/assessment") return <AssessmentHubPage />;

  if (route.path === "/muscles") {
    return (
      <MusclesPage
        key={`${route.query.get("mode") || "hub"}-${route.query.get("region") || "all"}`}
        mode={route.query.get("mode") || "hub"}
        region={route.query.get("region") || "all"}
      />
    );
  }

  if (route.path === "/marking") {
    return (
      <MarkingPage
        key={`${route.query.get("mode") || "hub"}-${route.query.get("group") || "heart"}`}
        mode={route.query.get("mode") || "hub"}
        group={route.query.get("group") || "heart"}
      />
    );
  }

  if (route.path === "/nerves") {
    return (
      <NervesPage
        key={`${route.query.get("mode") || "hub"}-${route.query.get("region") || "all"}-${route.query.get("nerve") || ""}`}
        mode={route.query.get("mode") || "hub"}
        region={route.query.get("region") || "all"}
        nerveId={route.query.get("nerve") || undefined}
      />
    );
  }

  const nerve = matchPath(route.path, "/nerves/:nerveId");
  if (nerve) {
    return <NervesPage key={nerve.nerveId} mode="detail" region="all" nerveId={nerve.nerveId} />;
  }

  const skill = matchPath(route.path, "/skills/:skillId");
  if (skill) {
    return <SkillsPage key={skill.skillId} skillId={skill.skillId} mode={route.query.get("mode") || "study"} />;
  }

  if (route.path === "/flashcards") {
    return <FlashcardsPage category={route.query.get("category") || "all"} />;
  }

  if (route.path === "/matching") return <MatchingPage />;

  if (route.path === "/quiz") {
    return <QuizPage topic={route.query.get("topic") || "all"} />;
  }

  if (route.path === "/pathologies") return <PathologiesPage />;

  const pathology = matchPath(route.path, "/pathologies/:pathologyId");
  if (pathology) {
    return <PathologyDetailPage key={pathology.pathologyId} pathologyId={pathology.pathologyId} />;
  }

  return <HomePage stats={stats} />;
}
