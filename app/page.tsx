import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import ProjectList from "./components/ProjectList";
import FadeInSection from "./components/FadeInSection";
import Terminal from "./components/Terminal";
import GitHubActivity from "./components/GitHubActivity";
import Footer from "./components/Footer";
import ContactCTA from "./components/ContactCTA";
import SectionLabel from "./components/SectionLabel";
import TopNav from "./components/TopNav";
import { projects } from "./content";

function BandDivider() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-3.5 border-y border-line relative z-10"
    />
  );
}

export default function Home() {
  const basePath =
    process.env.NODE_ENV === "production" ? "/Haardik-Sagar-Portfolio" : "";

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <TopNav />

      {/* Continuous vertical hatched frame rails flanking the content column */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[720px] justify-between z-0"
      >
        <div className="w-5 h-full border-x border-line hatch-rail" />
        <div className="w-5 h-full border-x border-line hatch-rail" />
      </div>

      <main className="relative z-10">
        {/* Top horizontal frame line */}
        <BandDivider />

        {/* Header with scoped background video */}
        <div
          id="intro"
          className="relative overflow-hidden mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-16"
        >
          <video
            aria-hidden="true"
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none absolute inset-0 w-full h-full object-cover"
          >
            <source src={`${basePath}/assets/bg.mp4`} type="video/mp4" />
          </video>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/45"
          />
          <div className="relative z-10">
            <Header />
          </div>
        </div>

        <BandDivider />

        {/* About */}
        <div className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14">
          <AboutMe />
        </div>

        <BandDivider />

        {/* Projects */}
        <FadeInSection>
          <section
            id="projects"
            className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14"
          >
            <SectionLabel>Projects</SectionLabel>
            <ProjectList projects={projects} />
          </section>
        </FadeInSection>

        <BandDivider />

        {/* Technical */}
        <section
          id="technical"
          className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14"
        >
          <SectionLabel>Technical</SectionLabel>
          <Terminal />
        </section>

        <BandDivider />

        {/* GitHub Activity */}
        <FadeInSection>
          <section
            id="activity"
            className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14"
          >
            <SectionLabel>GitHub activity</SectionLabel>
            <GitHubActivity />
          </section>
        </FadeInSection>

        <BandDivider />

        {/* Contact */}
        <section
          id="contact"
          className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14"
        >
          <ContactCTA />
        </section>

        <BandDivider />

        {/* Footer */}
        <div className="mx-auto max-w-content px-6 sm:px-8 py-12 sm:py-14">
          <Footer />
        </div>

        <BandDivider />
      </main>
    </div>
  );
}
