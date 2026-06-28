/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from "react";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experiences from "./components/Experiences";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import LoadingScreen from "./components/LoadingScreen";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const completeLoading = useCallback(() => setIsLoading(false), []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={completeLoading} />}
      </AnimatePresence>

      <div className="min-h-screen bg-[#050505] text-[#eeeeee] transition-all duration-300 antialiased font-sans flex flex-col justify-between">
        {/* Dynamic Header navbar */}
        <Navbar />

        <main className="flex-grow">
          {/* Stage 1: Welcome & Cover splash */}
          <Hero />

          {/* Stage 2: Profile introduction and education credential */}
          <AboutMe />

          {/* Stage 3: Filterable Experience layout cards representing PDF Slides */}
          <Experiences />

          {/* Stage 4: Technical Skills matrix */}
          <Skills />

          {/* Stage 5: Contact details */}
          <Contact />
        </main>
      </div>
    </>
  );
}
