import React from "react";
import SectionTitle from "./SectionTitle";

function Experience({ experiences }) {
  return (
    <section className="content-section" id="experience" aria-label="Experience section">
      <div className="container">
        <SectionTitle title="Experience" subtitle="My professional journey" />
        <div className="timeline-grid">
          {experiences.map((experience) => (
            <article className="timeline-card" key={experience.id}>
              <h3>{experience.company}</h3>
              <p className="timeline-role">{experience.role}</p>
              <p className="timeline-duration">{experience.duration}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
