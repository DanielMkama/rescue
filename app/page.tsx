import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HowItWorks } from "@/components/home/HowItWorks";
import { RescueDayIntro } from "@/components/home/RescueDayIntro";
import { CommunitySection } from "@/components/home/CommunitySection";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <HowItWorks />
      <RescueDayIntro />
      <CommunitySection />
      <FinalCta />
    </>
  );
}
