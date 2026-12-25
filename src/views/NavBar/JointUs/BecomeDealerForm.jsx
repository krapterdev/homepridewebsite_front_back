
'use client';

import React, { useState } from "react";
import "./BecomeDealerForm.css";

const dealerBenefits = [
  "High-Quality Tile Adhesive Products",
  "Attractive Dealer Margins",
  "Consistent Product Availability",
  "Brand Support And Product Guidance",
  "Growing Demand In The Construction Market",
];

const dealerSteps = [
  "Submit Your Inquiry Through The Dealer Form",
  "Share Basic Business Details",
  "Our Team Will Contact You",
  "Start Your Journey As An Authorized Dealer",
];

const dealerApplicants = [
  "Building Material Dealers",
  "Hardware And Tile Showrooms",
  "Construction Supply Businesses",
  "Distributors And Stockists",
];

const dealerProducts = [
  "Tile Adhesive",
  "Epoxy Products",
  "Tile Grout",
  "Tile Cleaner",
  "Tap Cleaner",
];

export default function BecomeDealerForm({ onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setErrorMsg("");

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    if (typeof onSubmit === "function") {
      onSubmit(values);
    }

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "dealer", data: values }),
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
    <main className="btad-page">

      {/* SECTION 1 — INTRODUCTION */}
      <section className="btad-intro" aria-labelledby="btad-title">
        <h1 id="btad-title">Become Tile Adhesive Dealer</h1>

        <div className="btad-divider" aria-hidden="true" />

        <p>
          Become Tile Adhesive Dealer With Home Pride Adhesive
          And Grow Your Business. We Offer High-Quality Products,
          Strong Market Demand, And Reliable Support. Our Brand
          Helps Dealers Succeed In The Construction Materials Industry.
        </p>

        <p>
          We Focus On Long-Term Partnerships. We Support Dealers
          At Every Stage.
        </p>
      </section>

      {/* SECTION 2 — DEALER FORM + VIDEO */}
      <section
        className="btad-join"
        aria-label="Dealer enquiry and introduction video"
      >
        <form className="btad-form" onSubmit={handleSubmit}>
          <label className="btad-sr-only" htmlFor="btad-name">
            Full Name
          </label>
          <input
            id="btad-name"
            name="fullName"
            type="text"
            placeholder="Enter Your Full Name"
            autoComplete="name"
            required
          />

          <label className="btad-sr-only" htmlFor="btad-mobile">
            Mobile Number
          </label>
          <input
            id="btad-mobile"
            name="mobileNumber"
            type="tel"
            placeholder="Enter Mobile Number"
            autoComplete="tel"
            required
          />

          <label className="btad-sr-only" htmlFor="btad-email">
            Email Address
          </label>
          <input
            id="btad-email"
            name="email"
            type="email"
            placeholder="Email Address"
            autoComplete="email"
            required
          />

          <label className="btad-sr-only" htmlFor="btad-address">
            Full Address
          </label>
          <input
            id="btad-address"
            name="fullAddress"
            type="text"
            placeholder="Enter Your Full Address"
            autoComplete="street-address"
            required
          />

          <button
            type="submit"
            disabled={submitting || submitted}
            className="btad-submit"
            style={{
              opacity: submitting || submitted ? 0.65 : 1,
              cursor: submitting || submitted ? "not-allowed" : "pointer",
            }}
          >
            {submitting ? "Submitting..." : submitted ? "Submitted!" : "Become Dealer"}
          </button>

          {submitted && (
            <p role="status" style={{ marginTop: "12px", color: "#15803d", fontWeight: 600 }}>
              Thank you! Your dealer inquiry has been submitted. Redirecting to home page...
            </p>
          )}
          {errorMsg && (
            <p role="alert" style={{ marginTop: "12px", color: "#dc2626", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}
        </form>

        <div className="btad-video">
          <iframe
            src="https://www.youtube.com/embed/Fnczq8yleyc"
            title="Home Pride Tile Adhesive"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      {/* SECTION 3 — WHY BECOME A DEALER */}
      <section className="btad-why" aria-labelledby="btad-why-title">
        <div className="btad-why-content">
          <h2 id="btad-why-title">
            Why Become a Tile Adhesive Dealer with Us
          </h2>

          <div className="btad-divider" aria-hidden="true" />

          <p>
            Home Pride Adhesive Supplies Premium Tile Adhesive
            Solutions. Our Products Deliver Strong Bonding And
            Consistent Performance. Dealers Trust Our Quality
            And Reliability.
          </p>

          <p>
            We Help You Build Customer Confidence And Repeat Sales.
          </p>

          <h3>Benefits Of Becoming Our Tile Adhesive Dealer</h3>

          <ul className="btad-plain-list">
            {dealerBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <p>
            We Design Our Dealer Program For Sustainable Growth.
          </p>
        </div>

        <div className="btad-why-image">
          <img
            src="/uploads/site/c93b75-Our-Vision.webp"
            alt="Construction professional near a building under construction"
            loading="lazy"
           decoding="async"/>
        </div>
      </section>

      {/* SECTION 4 — HOW TO DEALER / WHO CAN APPLY */}
      <section
        className="btad-info-grid"
        aria-label="Dealer process and eligibility"
      >
        <div className="btad-info-column">
          <h2>How To Dealer</h2>

          <p>The Process Is Simple:</p>

          <ol>
            {dealerSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <p>We Ensure A Smooth Onboarding Process.</p>
        </div>

        <div className="btad-info-column">
          <h2>Who Can Apply</h2>

          <p>We Invite Applications From:</p>

          <ul className="btad-plain-list">
            {dealerApplicants.map((applicant) => (
              <li key={applicant}>{applicant}</li>
            ))}
          </ul>

          <p>
            If You Want To Expand Your Product Line, We Welcome You.
          </p>
        </div>
      </section>

      {/* SECTION 5 — PRODUCT RANGE */}
      <section
        className="btad-range"
        aria-labelledby="btad-range-title"
      >
        <h2 id="btad-range-title">
          Product Range Available For Dealers
        </h2>

        <p>
          Our Tile Adhesive Dealers Can Offer A Complete
          Construction Product Portfolio:
        </p>

        <ol>
          {dealerProducts.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ol>

        <p>
          This Range Helps Dealers Serve Multiple Customer Segments.
        </p>
      </section>

    </main>
  );
}
