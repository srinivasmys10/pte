import { useEffect, useRef } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header, themeForPath } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import SectionPage from "./pages/SectionPage.jsx";
import PlanPage from "./pages/PlanPage.jsx";
import SourcesPage from "./pages/SourcesPage.jsx";
import MocksPage from "./pages/MocksPage.jsx";
import MockRunnerPage from "./pages/MockRunnerPage.jsx";
import DrillPage from "./pages/DrillPage.jsx";
import EnglishPage from "./pages/EnglishPage.jsx";

function RouteEffects() {
  const location = useLocation();
  const prevPath = useRef(location.pathname);

  useEffect(() => {
    const theme = themeForPath(location.pathname);
    document.body.dataset.theme = theme;
    document.title =
      theme === "english"
        ? "Everyday English — Speaking + writing plan"
        : "Superior Sprint — PTE Academic in 10 days";
  }, [location.pathname]);

  useEffect(() => {
    const pathChanged = prevPath.current !== location.pathname;
    prevPath.current = location.pathname;
    // Only reset scroll on an actual page change. Query-only updates (e.g. a
    // section page stripping ?go= after it has scrolled to a target) must not
    // yank the reader back to the top.
    if (pathChanged && !location.search) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.pathname, location.search]);

  return null;
}

function SkipLink() {
  const skip = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (!main) return;
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <a href="#main" className="skip-link" onClick={skip}>
      Skip to content
    </a>
  );
}

export default function App() {
  return (
    <HashRouter>
      <RouteEffects />
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/speaking" element={<SectionPage key="speaking" section="speaking" />} />
          <Route path="/writing" element={<SectionPage key="writing" section="writing" />} />
          <Route path="/reading" element={<SectionPage key="reading" section="reading" />} />
          <Route path="/listening" element={<SectionPage key="listening" section="listening" />} />
          <Route path="/mocks" element={<MocksPage />} />
          <Route path="/mocks/:setId" element={<MockRunnerPage />} />
          <Route path="/drills/:section/:category" element={<DrillPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/english" element={<EnglishPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}
