
'use client';

import React, { useState } from "react";
import "./ApplyingJobForm.css";

const jobOpportunities = [
  "Manufacturing And Production",
  "Quality Control And Testing",
  "Sales And Marketing",
  "Accounts And Administration",
  "Technical And Site Support",
];

const applicationSteps = [
  "Fill Out The Job Application Form",
  "Upload Your Resume",
  "Share Basic Personal And Professional Details",
  "Our HR Team Will Contact Shortlisted Candidates",
];

export default function ApplyingJobForm({ onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setErrorMsg("");

    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const values = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, v instanceof File ? v.name : v])
    );

    if (typeof onSubmit === "function") {
      onSubmit(values);
    }

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "job", data: values }),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => {
          window.location.assign("/");
        }, 2500);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="applying-job-form">

      {/* SECTION 1 — INTRODUCTION */}
      <section className="applying-job-form-intro">
        <div className="applying-job-form-container">

          <span className="applying-job-form-eyebrow">
            [ JOIN US ]
          </span>

          <h1>Job in Construction Company</h1>

          <div className="applying-job-form-divider" />

          <p>
            Looking For A <strong>Job In A Construction
            Company</strong>? Home Pride Adhesive Offers Career
            Opportunities For Skilled And Motivated Professionals.
            We Work In The Construction Materials And Tile Adhesive
            Manufacturing Sector. Our Company Values Growth,
            Learning, And Teamwork.
          </p>

          <p>
            We Welcome Candidates Who Want To Build A Strong
            Future In The Construction Industry.
          </p>

        </div>
      </section>

      {/* SECTION 2 — IMAGE + APPLICATION FORM */}
      <section className="applying-job-form-apply">

        <div className="applying-job-form-container applying-job-form-apply-grid">

          <div className="applying-job-form-image">
            <img
              src="/uploads/site/5d0d8c-we-are-hiring-illustration-with-cartoon-people-2025-10-20-05-59-05-utc.gif.webp"
              alt="We are hiring illustration"
              loading="lazy"
             decoding="async"/>
          </div>

          <form
            className="applying-job-form-fields"
            onSubmit={handleSubmit}
          >

            <div className="applying-job-form-name-row">
              <label className="applying-job-form-sr-only" htmlFor="ajf-first-name">
                First Name
              </label>
              <input
                id="ajf-first-name"
                type="text"
                name="firstName"
                placeholder="First Name"
                autoComplete="given-name"
                required
              />

              <label className="applying-job-form-sr-only" htmlFor="ajf-last-name">
                Last Name
              </label>
              <input
                id="ajf-last-name"
                type="text"
                name="lastName"
                placeholder="Last Name"
                autoComplete="family-name"
                required
              />
            </div>

            <label className="applying-job-form-sr-only" htmlFor="ajf-phone">
              Mobile Number
            </label>
            <input
              id="ajf-phone"
              type="tel"
              name="mobileNumber"
              placeholder="Mobile Number"
              autoComplete="tel"
              required
            />

            <label className="applying-job-form-sr-only" htmlFor="ajf-email">
              Email Address
            </label>
            <input
              id="ajf-email"
              type="email"
              name="email"
              placeholder="Enter Your Email"
              autoComplete="email"
              required
            />

            <label className="applying-job-form-sr-only" htmlFor="ajf-state">
              State
            </label>
            <input
              id="ajf-state"
              type="text"
              name="state"
              placeholder="Enter Your State"
              autoComplete="address-level1"
              required
            />

            <label className="applying-job-form-sr-only" htmlFor="ajf-profile">
              Job Profile
            </label>
            <input
              id="ajf-profile"
              type="text"
              name="jobProfile"
              placeholder="Job Profile"
              required
            />

            <label className="applying-job-form-sr-only" htmlFor="ajf-resume">
              Resume Link
            </label>
            <input
              id="ajf-resume"
              type="url"
              name="resumeLink"
              placeholder="Past Resume Link"
              required
            />

            <button
              type="submit"
              disabled={submitting || submitted}
              className="applying-job-form-submit"
              style={{
                opacity: submitting || submitted ? 0.65 : 1,
                cursor: submitting || submitted ? "not-allowed" : "pointer",
              }}
            >
              {submitting ? "Submitting..." : submitted ? "Submitted!" : "Submit Form"}
            </button>

            {submitted && (
              <p role="status" style={{ marginTop: "12px", color: "#15803d", fontWeight: 600 }}>
                Thank you! Your job application has been submitted. Redirecting to home page...
              </p>
            )}
            {errorMsg && (
              <p role="alert" style={{ marginTop: "12px", color: "#dc2626", fontWeight: 600 }}>
                {errorMsg}
              </p>
            )}

          </form>

        </div>
      </section>

      {/* SECTION 3 — CAREER INFORMATION */}
      <section className="applying-job-form-info">

        <div className="applying-job-form-container applying-job-form-info-grid">

          <article className="applying-job-form-info-block">
            <h2>Why Work With Our Construction Company</h2>
            <div className="applying-job-form-divider" />

            <p>
              We Provide A Professional Work Environment.
              Our Team Focuses On Quality And Innovation.
              Employees Get Opportunities To Grow And Develop Skills.
            </p>

            <p>
              We Believe In Long-Term Careers And Mutual Success.
            </p>
          </article>

          <article className="applying-job-form-info-block">
            <h2>Current Job Opportunities</h2>
            <div className="applying-job-form-divider" />

            <p>
              We Offer Job Opportunities In Different Departments,
              Including:
            </p>

            <ol>
              {jobOpportunities.map((job) => (
                <li key={job}>{job}</li>
              ))}
            </ol>

            <p>New Openings Depend On Business Requirements.</p>
          </article>

          <article className="applying-job-form-info-block">
            <h2>
              How to Apply for a Job in Our Construction Company
            </h2>

            <div className="applying-job-form-divider" />

            <p>The Application Process Is Simple:</p>

            <ol>
              {applicationSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p>We Ensure A Fair And Transparent Hiring Process.</p>
          </article>

          <article className="applying-job-form-info-block">
            <h2>Build Your Career With Us</h2>
            <div className="applying-job-form-divider" />

            <p>
              A Job In A Construction Company Offers Stability
              And Growth. At Home Pride Adhesive, We Support
              Learning And Performance. Join Us And Become
              Part Of A Growing Organization.
            </p>
          </article>

        </div>
      </section>

    </main>
  );
}
