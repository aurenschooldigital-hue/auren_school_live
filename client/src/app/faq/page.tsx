import React from "react";
import FaqHero from "./components/FaqHero";
import FaqExplorer from "./components/FaqExplorer";
import FaqUnanswered from "./components/FaqUnanswered";
import FaqNextStep from "./components/FaqNextStep";
import SmoothScroll from "@/components/ui/SmoothScroll";

const page = () => {
  return (
    <SmoothScroll>
      <div>
        <FaqHero />
        <FaqExplorer />
        <FaqUnanswered />
        <FaqNextStep />
      </div>
    </SmoothScroll>
  );
};

export default page;
