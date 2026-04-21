import React from "react";

function Hero({ name, role, intro, resumeLink }) {
  return (
    <section className="hero-section" id="home" aria-label="Hero section">
      <div className="container hero-content">
        <p className="hero-greeting">Hello, I am</p>
        <h1>{name}</h1>
        <h2>{role}</h2>
        <p className="hero-intro">{intro}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={resumeLink} download>
            Download Resume
          </a>
          <a className="btn btn-outline" href="#contact">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
