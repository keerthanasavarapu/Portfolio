import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { aboutPageContent, personalInfo } from "../assets/data";
import profileImage from "../assets/keerthana-profile.png";
import reactNativeIcon from "../assets/skills/react-native.svg";
import androidStudioIcon from "../assets/skills/android-studio.svg";
import playConsoleIcon from "../assets/skills/google-play-console.svg";
import xcodeIcon from "../assets/skills/xcode.svg";
import appStoreIcon from "../assets/skills/app-store-connect.svg";
import javascriptIcon from "../assets/skills/javascript.svg";
import seoIcon from "../assets/skills/sco.svg";
import firebaseIcon from "../assets/skills/firebase.svg";
import gcpIcon from "../assets/skills/google-cloud-console.svg";
import wordpressIcon from "../assets/skills/wordpress.svg";
import godaddyIcon from "../assets/skills/godaddy.svg";
import hostingerIcon from "../assets/skills/hostinger.svg";
import canvaIcon from "../assets/skills/canva.svg";
import githubIcon from "../assets/skills/git-github.svg";

const aboutToolIconMap = {
  "React Native": reactNativeIcon,
  "Android Studio": androidStudioIcon,
  "Google Play Console": playConsoleIcon,
  Xcode: xcodeIcon,
  "App Store Connect": appStoreIcon,
  JavaScript: javascriptIcon,
  SEO: seoIcon,
  "Firebase (Authentication, Cloud Messaging, Firestore)": firebaseIcon,
  "Google Cloud Console": gcpIcon,
  WordPress: wordpressIcon,
  GoDaddy: godaddyIcon,
  Hostinger: hostingerIcon,
  Canva: canvaIcon,
  "Git & GitHub": githubIcon
};

function AboutPage() {
  const toolsForSlider = [...aboutPageContent.tools, ...aboutPageContent.tools];

  return (
    <>
      <Navbar />
      <main className="about-page">
        <section className="about-page-hero" aria-label="About page hero">
          <div className="container about-page-hero-layout">
            <div className="about-page-hero-content">
              <h1>{aboutPageContent.title}</h1>
              <p className="about-page-subtitle">{aboutPageContent.subtitle}</p>
              <p className="about-page-summary">{aboutPageContent.summary}</p>
            </div>

            <div className="about-page-hero-image-wrap">
              <img src={profileImage} alt="Keerthana Savarapu" className="about-page-hero-image" />
            </div>
          </div>
        </section>

        <section className="about-page-details" aria-label="Professional highlights">
          <div className="container">
            <article className="about-page-card">
              <h2>What I Do</h2>
              <div className="about-page-story">
                {aboutPageContent.whatIDoParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <div className="about-tools-section">
              <h2>Tools & Platforms</h2>
              <div className="about-tools-slider">
                <div className="about-tools-track">
                  {toolsForSlider.map((tool, index) => (
                  <article key={`${tool}-${index}`} className="about-tool-card">
                    <img src={aboutToolIconMap[tool]} alt={`${tool} icon`} />
                    <h3>{tool}</h3>
                  </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer name={personalInfo.name} />
    </>
  );
}

export default AboutPage;
