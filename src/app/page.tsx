import { CareerSection } from "@/components/career-section";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProjectsSection />
        <CareerSection />
        <SkillsSection />
      </main>
      <SiteFooter />
    </>
  );
}
