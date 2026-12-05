import SmoothScroll from "@/components/ui/SmoothScroll";
import React from "react";
import GalleryHero from "./components/GalleryHero";
import PhotoCollection from "./components/PhotoCollection";
import VisualJournal from "./components/VisualJournal";
// import CuratedFolios from "./components/CuratedFolios";
import DocumentationEthos from "./components/DocumentationEthos";
import HeartShowcase from "./components/HeartShowcase";
import GalleryCta from "./components/GalleryCta";

const page = () => {
  return (
    <SmoothScroll>
      <div className="overflow-x-hidden">
        <GalleryHero />
        <PhotoCollection />
        <VisualJournal />
        {/* <CuratedFolios /> */}
        <DocumentationEthos />
        <HeartShowcase />
        <GalleryCta />
      </div>
    </SmoothScroll>
  );
};

export default page;
