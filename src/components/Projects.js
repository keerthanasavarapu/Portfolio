import React from "react";
import SectionTitle from "./SectionTitle";
import playStoreIcon from "../assets/icons/play-store.svg";
import appStoreIcon from "../assets/icons/app-store.svg";

function Projects({ projects, showViewAll = false }) {
  return (
    <section className="content-section" id="projects" aria-label="Projects section">
      <div className="container">
        <SectionTitle title="Projects" subtitle="Featured work I have delivered" />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <h3>{project.name}</h3>
              {project.platform && <p className="project-platform">Platform: {project.platform}</p>}
              <p>{project.description}</p>

              <ul className="tech-stack-list">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              {project.storeLinks && (
                <div className="project-links">
                  {project.storeLinks.playStore && (
                    <a
                      className="store-link"
                      href={project.storeLinks.playStore}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={playStoreIcon} alt="Play Store icon" />
                      <span>Play Store</span>
                    </a>
                  )}
                  {project.storeLinks.appStore && (
                    <a
                      className="store-link"
                      href={project.storeLinks.appStore}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={appStoreIcon} alt="App Store icon" />
                      <span>App Store</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        {showViewAll && (
          <div className="projects-view-all">
            <a className="btn btn-primary" href="/projects">
              View All Projects
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
