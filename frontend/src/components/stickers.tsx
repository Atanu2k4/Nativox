"use client";

import {
  ConeSticker,
  CuriousGlobeSticker,
  KuroHeadphonesSticker,
  MochiLaptopSticker,
  NoriHeadphonesSticker,
  SparkleTrioSticker,
} from "stick-it-up";

export function HeroStickers() {
  return (
    <>
      <div className="pointer-events-auto absolute -left-24 top-4 hidden -rotate-[10deg] lg:block">
        <NoriHeadphonesSticker size={96} peel />
      </div>
      <div className="pointer-events-auto absolute -right-24 -top-2 hidden rotate-[10deg] lg:block">
        <SparkleTrioSticker size={96} peel />
      </div>
    </>
  );
}

export function FeatureSticker({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="pointer-events-auto absolute -right-3 -top-6 z-10 rotate-[8deg] sm:-right-5 sm:-top-7">
        <CuriousGlobeSticker size={96} peel />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="pointer-events-auto absolute -left-3 -top-6 z-10 -rotate-[8deg] sm:-left-5 sm:-top-7">
        <KuroHeadphonesSticker size={96} peel />
      </div>
    );
  }
  return (
    <div className="pointer-events-auto absolute -right-3 -top-6 z-10 rotate-[6deg] sm:-right-5 sm:-top-7">
      <MochiLaptopSticker size={96} peel />
    </div>
  );
}

export function WorkflowSticker() {
  return (
    <div className="pointer-events-auto absolute -top-8 right-2 hidden rotate-[10deg] md:block lg:right-6">
      <ConeSticker size={96} peel />
    </div>
  );
}
