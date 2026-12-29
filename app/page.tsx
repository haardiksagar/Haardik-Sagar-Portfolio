import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import ProjectList from "./components/ProjectList";
import Currently from "./components/Currently";
import AccordionList from "./components/AccordionList";
import FadeInSection from "./components/FadeInSection";
import Terminal from "./components/Terminal";
import GitHubActivity from "./components/GitHubActivity";
import Achievements from "./components/Achievements";
import Footer from "./components/Footer";
import ContactCTA from "./components/ContactCTA";
import SectionLabel from "./components/SectionLabel";
import { previously, projects } from "./content";

export default function Home() {
  return (
    <main className="mx-auto max-w-content px-6 sm:px-8 py-16 sm:py-24">
      <Header />

      <AboutMe />

      <FadeInSection>
        <section className="mt-16">
          <SectionLabel>Projects</SectionLabel>
          <ProjectList projects={projects} />
        </section>
      </FadeInSection>

      {/* <Currently />

      <section className="mt-16">
        <SectionLabel>Previously</SectionLabel>
        <AccordionList items={previously} />
      </section> */}

      <section className="mt-16">
        <SectionLabel>Technical</SectionLabel>
        <Terminal />
      </section>

      <FadeInSection>
        <section className="mt-16">
          <SectionLabel>GitHub activity</SectionLabel>
          <GitHubActivity />
        </section>
      </FadeInSection>
          
      {/* <section className="mt-16">
        <SectionLabel>Achievements</SectionLabel>
        <Achievements />
      </section> */}

      <section className="mt-20">
        <ContactCTA />
      </section>

      <Footer />
    </main>
  );
}
