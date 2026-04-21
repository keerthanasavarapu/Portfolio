import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { experiences, featuredProjects, personalInfo, skills } from "../assets/data";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero
          name={personalInfo.name}
          role={personalInfo.role}
          intro={personalInfo.intro}
          resumeLink={personalInfo.resumeLink}
        />
        <About about={personalInfo.about} />
        <Skills skills={skills} />
        <Projects projects={featuredProjects} showViewAll />
        <Experience experiences={experiences} />
        <Contact socialLinks={personalInfo.socialLinks} />
      </main>
      <Footer name={personalInfo.name} />
    </>
  );
}

export default Home;
