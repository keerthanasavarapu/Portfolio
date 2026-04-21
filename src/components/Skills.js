import React from "react";
import SectionTitle from "./SectionTitle";
import reactNativeIcon from "../assets/skills/react-native.svg";
import javascriptIcon from "../assets/skills/javascript.svg";
import scoIcon from "../assets/skills/sco.svg";
import htmlIcon from "../assets/skills/html.svg";
import cssIcon from "../assets/skills/css.svg";
import wordpressIcon from "../assets/skills/wordpress.svg";
import apiIcon from "../assets/skills/api-integration.svg";

const skillIconMap = {
  "React Native": reactNativeIcon,
  JavaScript: javascriptIcon,
  SCO: scoIcon,
  HTML: htmlIcon,
  CSS: cssIcon,
  WordPress: wordpressIcon,
  "API Integration": apiIcon
};

function Skills({ skills }) {
  return (
    <section className="content-section" id="skills" aria-label="Skills section">
      <div className="container">
        <SectionTitle title="Skills" subtitle="Technologies I work with" />
        <div className="skills-logo-grid">
          {skills.map((skill) => (
            <article className="skill-logo-card" key={skill}>
              <img src={skillIconMap[skill]} alt={`${skill} icon`} />
              <h3>{skill}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
