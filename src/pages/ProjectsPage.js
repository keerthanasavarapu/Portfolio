import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { mobileProjects, personalInfo, websiteProjects } from "../assets/data";
import playStoreIcon from "../assets/icons/play-store.svg";
import appStoreIcon from "../assets/icons/app-store.svg";
import siteOneImageOne from "../assets/website-showcase/site1-1.png";
import siteOneImageTwo from "../assets/website-showcase/site1-2.png";
import siteOneImageThree from "../assets/website-showcase/site1-3.png";
import siteOneImageFour from "../assets/website-showcase/site1-4.png";
import siteTwoImageOne from "../assets/website-showcase/site2-1.png";
import siteTwoImageTwo from "../assets/website-showcase/site2-2.png";
import siteTwoImageThree from "../assets/website-showcase/site2-3.png";
import siteTwoImageFour from "../assets/website-showcase/site2-4.png";
import siteTwoImageFive from "../assets/website-showcase/site2-5.png";
import siteTwoImageSix from "../assets/website-showcase/site2-6.png";

const websiteOneShots = [siteOneImageOne, siteOneImageTwo, siteOneImageThree, siteOneImageFour];
const websiteTwoShots = [
  siteTwoImageOne,
  siteTwoImageTwo,
  siteTwoImageThree,
  siteTwoImageFour,
  siteTwoImageFive,
  siteTwoImageSix
];

function ProjectGroup({ title, subtitle, items }) {
  return (
    <section className="projects-page-group" aria-label={title}>
      <div className="container">
        <div className="projects-group-heading">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="projects-page-grid">
          {items.map((project) => (
            <article className="projects-page-card" key={`${title}-${project.id}`}>
              <h3>{project.name}</h3>
              <p className="projects-page-platform">Platform: {project.platform}</p>
              <p className="projects-page-summary">{project.summary}</p>

              <h4>Tech Stack</h4>
              <ul className="projects-page-tech">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {project.storeLinks && (
                <>
                  <h4>App Links</h4>
                  <div className="projects-page-links">
                    {project.storeLinks.playStore && (
                      <a className="store-link" href={project.storeLinks.playStore} target="_blank" rel="noreferrer">
                        <img src={playStoreIcon} alt="Play Store icon" />
                        <span>Play Store</span>
                      </a>
                    )}
                    {project.storeLinks.appStore && (
                      <a className="store-link" href={project.storeLinks.appStore} target="_blank" rel="noreferrer">
                        <img src={appStoreIcon} alt="App Store icon" />
                        <span>App Store</span>
                      </a>
                    )}
                  </div>
                </>
              )}

              <h4>What I worked on</h4>
              <ul className="projects-page-points">
                {project.contributions.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WebsiteShowcase() {
  return (
    <section className="projects-page-group website-showcase-section" aria-label="Website design showcase">
      <div className="container">
        <div className="projects-group-heading">
          <h2>Creative Website Showcase</h2>
          <p>Two WordPress websites presented in a custom editorial-style visual wall.</p>
        </div>

        <div className="website-collage website-collage-one">
          {websiteOneShots.map((image, index) => (
            <figure className={`website-shot-card shot-one-${index + 1}`} key={`site-one-${index + 1}`}>
              <img src={image} alt={`Website one screenshot ${index + 1}`} />
            </figure>
          ))}
        </div>

        <div className="website-collage website-collage-two">
          {websiteTwoShots.map((image, index) => (
            <figure className={`website-shot-card shot-two-${index + 1}`} key={`site-two-${index + 1}`}>
              <img src={image} alt={`Website two screenshot ${index + 1}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="projects-page">
        <section className="projects-page-hero" aria-label="Projects page hero">
          <div className="container">
            <h1>Projects</h1>
            <p>
              A complete overview of my mobile and website projects, including platform, stack, and
              implementation details.
            </p>
          </div>
        </section>

        <ProjectGroup
          title="Mobile App Projects"
          subtitle="React Native projects for Android and iOS"
          items={mobileProjects}
        />
        <ProjectGroup
          title="Website Projects"
          subtitle="WordPress and front-end website implementations"
          items={websiteProjects}
        />
        <WebsiteShowcase />
      </main>
      <Footer name={personalInfo.name} />
    </>
  );
}

export default ProjectsPage;
