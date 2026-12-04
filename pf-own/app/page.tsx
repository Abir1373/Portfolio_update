"use client";

import { useEffect } from "react";
import AOS from "aos";

import Hero from "./home_sections/hero";
import Skill from "./home_sections/skill";
import CareerJourney from "./home_sections/career_journey";

export default function Page() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      offset: 80,
      easing: "ease-out-cubic",
    });

    AOS.refresh();
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Hero />

      <div data-aos="flip-up">
        <CareerJourney />
      </div>

      <div data-aos="flip-up">
        <Skill />
      </div>
    </div>
  );
}
