import { useEffect, useState } from "react";
import { loadStats } from "./lib/storage";
import { matchPath, useHashRoute } from "./lib/router";
import { DrillPage } from "./pages/DrillPage";
import { HomePage } from "./pages/HomePage";
import { StudyPage } from "./pages/StudyPage";
import type { StatsMap } from "./data/types";

export default function App() {
  const route = useHashRoute();
  const [stats, setStats] = useState<StatsMap>(() => loadStats());
  const [section, setSection] = useState("all");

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
    return (
      <DrillPage
        key={drillSection}
        section={drillSection}
        stats={stats}
        onStats={setStats}
        onSection={setSection}
      />
    );
  }

  return <HomePage stats={stats} section={section} onSection={setSection} />;
}
