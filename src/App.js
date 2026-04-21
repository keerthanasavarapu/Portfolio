import React, { useEffect } from "react";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import "./assets/styles.css";

function App() {
  const pathName = window.location.pathname;
  const isAboutPage = pathName === "/about";
  const isProjectsPage = pathName === "/projects";
  const isContactPage = pathName === "/contact";

  useEffect(() => {
    if (!isContactPage) {
      return;
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [isContactPage]);

  if (isAboutPage) {
    return <AboutPage />;
  }

  if (isProjectsPage) {
    return <ProjectsPage />;
  }

  return <Home />;
}

export default App;
