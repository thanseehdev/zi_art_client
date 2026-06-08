import React from "react";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import Approach from "../components/Approach";
import FeaturedArtworks from "../components/FeaturedArtworks";
import PromoSection from "../components/PromoSection";
import Owner from "../components/Owner";

export default function Home() {
  return (
    <>
      <Hero />
      <Banner />
      <Approach />
      <FeaturedArtworks />
      <PromoSection />
      <Owner />
    </>
  );
}
