import React from "react";
import Navbar from "@/components/luminous/Navbar";
import Hero from "@/components/luminous/Hero";
import ExperienceGrid from "@/components/luminous/ExperienceGrid";
import MenuSection from "@/components/luminous/MenuSection";
import LocationFooter from "@/components/luminous/LocationFooter";
import FloatingContactBar from "@/components/luminous/FloatingContactBar";

export default function Home() {
  return (
    <div className="relative bg-obsidian min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ExperienceGrid />
      <MenuSection />
      <LocationFooter />
      <FloatingContactBar />
    </div>
  );
}