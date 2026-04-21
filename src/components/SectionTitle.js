import React from "react";

function SectionTitle({ title, subtitle }) {
  return (
    <header className="section-title-wrapper">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}

export default SectionTitle;
