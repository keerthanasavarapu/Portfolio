import React, { useState } from "react";
import SectionTitle from "./SectionTitle";

const initialFormData = {
  name: "",
  email: "",
  message: ""
};

const encodeFormData = (data) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");

function Contact({ socialLinks }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData({
          "form-name": "portfolio-contact",
          ...formData
        })
      });

      setSubmitError("");
      setIsSubmitted(true);
      setFormData(initialFormData);
    } catch (error) {
      setIsSubmitted(false);
      setSubmitError("Message could not be sent. Please try again.");
    }
  };

  return (
    <section className="content-section" id="contact" aria-label="Contact section">
      <div className="container">
        <SectionTitle title="Contact" subtitle="Let us build something great together" />

        <div className="contact-layout">
          <form
            className="contact-form"
            name="portfolio-contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            noValidate
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="portfolio-contact" />
            <input type="hidden" name="bot-field" />
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="field-error">{errors.name}</p>}

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me about your project"
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && <p className="field-error">{errors.message}</p>}

            <button className="btn btn-primary submit-button" type="submit">
              Send Message
            </button>

            {isSubmitted && (
              <p className="success-message">
                Thanks for your message! I will get back to you soon.
              </p>
            )}
            {submitError && <p className="field-error">{submitError}</p>}
          </form>

          <aside className="social-panel" aria-label="Social profile links">
            <h3>Connect with me</h3>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Contact;
