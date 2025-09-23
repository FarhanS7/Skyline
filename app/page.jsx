"use client";
import Footer from "@/components/main/Footer";
import AutozenHero from "@/components/main/GSAPDemo";
import LandingAnimation from "@/components/main/LandingSection";
import Projects from "@/components/main/Projects";

import { useState } from "react";

export default function Home() {
  const [showLanding, setShowLanding] = useState(true);
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {showLanding && (
        <LandingAnimation onComplete={() => setShowLanding(false)} />
      )}
      {/* <Navbar /> */}

      <AutozenHero />

      <Projects />

      <Footer />
    </>
  );
}
