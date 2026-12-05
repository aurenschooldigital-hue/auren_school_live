import React from "react";
import HomeHero from "./Components/HomeHero";
import HomeWelcome from "./Components/HomeWelcome";
import HomePillars from "./Components/HomePillars";
import HomePerspective from "./Components/HomePerspective";
// import HomeHumanAI from "./Components/HomeHumanAI";
// import HomeLearner from "./Components/HomeLearner";
// import HomeAdmissionsForm from "./Components/HomeAdmissionsForm";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home(): React.JSX.Element {
  return (
    <SmoothScroll>
    <div className="home-fonts">
      <HomeHero />
      <HomeWelcome />
      <HomePerspective />
      <HomePillars />
      {/* <HomeHumanAI /> */}
      {/* <HomeLearner /> */}
      {/* <HomeAdmissionsForm /> */}
    </div>
    </SmoothScroll>
  );
}