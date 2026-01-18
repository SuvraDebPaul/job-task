import ThemeToggle from "@/components/ThemeToggle";

import Image from "next/image";
import Hero from "./_components/home/Hero";
import Features from "./_components/home/Features";
import ServicesPreview from "./_components/home/ServicesPreview";
import ItemsSpotlight from "./_components/home/ItemsSpotlight";
import Testimonials from "./_components/home/Testimonials";
import FAQ from "./_components/home/FAQ";
import CTA from "./_components/home/CTA";
import Newsletter from "./_components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero></Hero>
      <Features></Features>
      <ServicesPreview></ServicesPreview>
      <ItemsSpotlight></ItemsSpotlight>
      <Testimonials></Testimonials>
      <FAQ></FAQ>
      <CTA></CTA>
      <Newsletter></Newsletter>
    </>
  );
}
