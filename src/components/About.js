import React from "react";
import SectionTitle from "./SectionTitle";
import profileImage from "../assets/keerthana-profile.png";

function About({ about }) {
  const aboutHighlights = [
    "3+ years building mobile and web solutions",
    "Android and iOS app publishing experience",
    "Performance-focused, API-driven development"
  ];

  return (
    <section className="content-section" id="about" aria-label="About me">
      <div className="container">
        <SectionTitle title="About Me" subtitle="Who I am and what I build" />
        <div className="about-layout">
          <div className="about-image-wrapper">
            <img className="about-image" src={profileImage} alt="Keerthana profile" />
            <div className="about-image-badge">React Native Developer</div>
          </div>

          <div className="about-content-card">
            <p className="about-text">{about}</p>
            <ul className="about-highlights-list">
              {aboutHighlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a className="about-cta-link" href="/about">
              Know more about me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
