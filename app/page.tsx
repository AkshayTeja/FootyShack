"use client";

import { useState } from "react";
import {
  GlobalStyles,
  Navbar,
  HeroSection,
  StatsBar,
  FeaturesSection,
  LocalitiesSection,
  Footer,
  OnboardingModal,
} from "../components/landing/index";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClub, setSelectedClub] = useState("");
  const [selectedLocality, setSelectedLocality] = useState("");

  const handleGetAccess = () => {
    if (email) setIsModalOpen(true);
  };

  const handleCompleteSignup = () => {
    // TODO: persist to Supabase
    console.log("Signup complete:", { email, selectedClub, selectedLocality });
    setIsModalOpen(false);
    setEmail("");
    setSelectedClub("");
    setSelectedLocality("");
  };

  return (
    <>
      <GlobalStyles />

      <main
        className="min-h-screen grid-bg"
        style={{ background: "var(--obsidian)" }}
      >
        <Navbar onEnterShack={() => setIsModalOpen(true)} />

        <HeroSection
          email={email}
          onEmailChange={setEmail}
          onGetAccess={handleGetAccess}
        />

        <StatsBar />

        <FeaturesSection />

        <LocalitiesSection onEnterShack={() => setIsModalOpen(true)} />

        <Footer />
      </main>

      <OnboardingModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        selectedClub={selectedClub}
        onClubChange={setSelectedClub}
        selectedLocality={selectedLocality}
        onLocalityChange={setSelectedLocality}
        onCompleteSignup={handleCompleteSignup}
      />
    </>
  );
}
