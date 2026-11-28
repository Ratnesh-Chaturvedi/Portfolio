import React from "react";
import "remixicon/fonts/remixicon.css";
import { MotionConfig } from "motion/react";

import { useTheme } from "./hooks/useTheme";
import TopBar from "./components/TopBar";
import Homepage from "./pages/Homepage";
import Project from "./pages/Project";
import Aboutme from "./pages/Aboutme";
import Skillpage from "./pages/Skillpage";
import Contact from "./pages/Contact";

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
        <TopBar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Homepage />
          <Project />
          <Aboutme />
          <Skillpage />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
