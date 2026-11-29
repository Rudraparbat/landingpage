import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Navbar, Hero, About, Work, VisionMission, Services, Gallery, Contact, Footer, ScrollToTop } from "./components";
import usePerformanceMonitoring from "./hooks/usePerformanceMonitoring";

const App = () => {
  // Initialize performance monitoring
  usePerformanceMonitoring();

  // Lifted state for filtering sections from Navbar
  const [activeWorkFilter, setActiveWorkFilter] = useState("All");
  const [activeServiceFilter, setActiveServiceFilter] = useState("All");

  return (
    // reducedMotion="user" disables transform animations for users who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollToTop />
        <Navbar setActiveWorkFilter={setActiveWorkFilter} setActiveServiceFilter={setActiveServiceFilter} />
        <main id="main" className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <About />
                  <Work activeTab={activeWorkFilter} setActiveTab={setActiveWorkFilter} />
                  <VisionMission />
                  <Services activeTab={activeServiceFilter} setActiveTab={setActiveServiceFilter} />
                  <Contact />
                </>
              }
            />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
