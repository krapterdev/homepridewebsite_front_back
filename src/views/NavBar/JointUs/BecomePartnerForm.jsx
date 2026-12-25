
'use client';

import React, { useState } from "react";
import "./BecomePartnerForm.css";

const partnerBenefits = [
  "High-Quality Tile Adhesive Products",
  "Competitive Pricing And Margins",
  "Consistent Supply And Quality Assurance",
  "Growing Brand Presence In The Market",
  "Technical And Product Support",
];

const partnerProducts = [
  "Tile Adhesive",
  "Epoxy Products",
  "Tile Grout",
  "Tile Cleaner",
  "Tap Cleaner",
];

const partnerApplicants = [
  "Building Material Dealers",
  "Distributors And Stockists",
  "Construction Supply Businesses",
  "Hardware And Tile Showrooms",
];

export default function BecomePartnerForm({ onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setErrorMsg("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    if (typeof onSubmit === "function") {
      onSubmit(values);
    }

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "partner", data: values }),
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
    <main className="become-partner-form">

      {/* ========== SECTION 1: INTRODUCTION ========== */}

      <section className="become-partner-form-intro">

        <span className="become-partner-form-kicker">
          BECOME A PARTNER
        </span>

        <h1>Tile Adhesive Partner</h1>

        <div className="become-partner-form-divider" />

        <p>
          Become A Trusted <strong>Tile Adhesive Partner</strong> With
          Home Pride Adhesive. We Support Dealers, Distributors,
          And Business Partners With High-Quality Products And
          Reliable Service. Our Brand Helps You Grow In The
          Construction Materials Market.
        </p>

        <p>
          We Believe In Long-Term Partnerships. We Focus On
          Quality, Consistency, And Mutual Growth.
        </p>

      </section>


      {/* ========== SECTION 2: PARTNER FORM + IMAGE ========== */}

      <section className="become-partner-form-join">

        <form
          className="become-partner-form-fields"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="fullName"
            placeholder="Enter Your Full Name"
            aria-label="Full Name"
            autoComplete="name"
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Enter Your Mobile Number"
            aria-label="Mobile Number"
            autoComplete="tel"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email Address"
            aria-label="Email Address"
            autoComplete="email"
            required
          />

          <div className="become-partner-form-field-row">

            <input
              type="text"
              name="address"
              placeholder="Office/Residential Address..."
              aria-label="Office or Residential Address"
              autoComplete="street-address"
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              aria-label="City"
              autoComplete="address-level2"
              required
            />

          </div>

          <div className="become-partner-form-field-row">

            <input
              type="text"
              name="state"
              placeholder="State"
              aria-label="State"
              autoComplete="address-level1"
              required
            />

            <input
              type="text"
              name="zip"
              placeholder="Zip"
              aria-label="ZIP Code"
              autoComplete="postal-code"
              required
            />

          </div>

          <input
            type="text"
            name="partnerProfile"
            placeholder="Enter Partner Profile"
            aria-label="Partner Profile"
            required
          />

          <button
            type="submit"
            disabled={submitting || submitted}
            className="become-partner-form-submit"
            style={{
              opacity: submitting || submitted ? 0.65 : 1,
              cursor: submitting || submitted ? "not-allowed" : "pointer",
            }}
          >
            {submitting ? "Submitting..." : submitted ? "Submitted!" : "Join Us"}
          </button>

          {submitted && (
            <p role="status" style={{ marginTop: "12px", color: "#15803d", fontWeight: 600 }}>
              Thank you! Your application has been submitted. Redirecting to home page...
            </p>
          )}
          {errorMsg && (
            <p role="alert" style={{ marginTop: "12px", color: "#dc2626", fontWeight: 600 }}>
              {errorMsg}
            </p>
          )}

        </form>


        <div className="become-partner-form-image">

          <img
            src="/uploads/site/32118f-hr_08-1536x1280.webp"
            alt="Home Pride business partnership illustration"
           loading="lazy" decoding="async"/>

        </div>

      </section>


      {/* ========== SECTION 3: WHY PARTNER / BENEFITS ========== */}

      <section className="become-partner-form-info-grid">

        <div className="become-partner-form-info-column">

          <h2>
            What Can We OfferWhy Partner with Home Pride Adhesive
          </h2>

          <div className="become-partner-form-divider" />

          <p>
            As A Tile Adhesive Partner, You Gain Access To Premium
            Construction Solutions. Our Products Meet Modern Tile
            Installation Requirements. They Deliver Strong Bonding
            And Dependable Performance.
          </p>

          <p>
            We Support Our Partners With Clear Communication
            And Timely Supply.
          </p>

        </div>


        <div className="become-partner-form-info-column">

          <h2>
            Benefits of Becoming a Tile Adhesive Partner
          </h2>

          <div className="become-partner-form-divider" />

          <ol>
            {partnerBenefits.map((benefit, index) => (
              <li key={index}>
                {benefit}
              </li>
            ))}
          </ol>

          <p>
            Our Partnership Model Supports Sustainable Business Growth.
          </p>

        </div>

      </section>


      {/* ========== SECTION 4: PRODUCTS / ELIGIBILITY ========== */}

      <section className="become-partner-form-info-grid become-partner-form-second-grid">

        <div className="become-partner-form-info-column">

          <h2>Product Range for Our Partners</h2>

          <div className="become-partner-form-divider" />

          <p>
            Our Tile Adhesive Partners Can Offer A Complete Range
            Of Construction Products:
          </p>

          <ol>
            {partnerProducts.map((product, index) => (
              <li key={index}>
                {product}
              </li>
            ))}
          </ol>

          <p>
            This Wide Range Helps Partners Serve Different Customer Needs.
          </p>

        </div>


        <div className="become-partner-form-info-column">

          <h2>
            Who Can Become a Tile Adhesive Partner
          </h2>

          <div className="become-partner-form-divider" />

          <ol className="become-partner-form-applicants">

            <li>
              We Welcome:

              <ol>
                {partnerApplicants.map((applicant, index) => (
                  <li key={index}>
                    {applicant}
                  </li>
                ))}
              </ol>

            </li>

          </ol>

          <p>
            If You Want To Expand Your Product Portfolio,
            We Are Ready To Work With You.
          </p>

        </div>

      </section>


      {/* ========== SECTION 5: PARTNERSHIP COMMITMENT ========== */}

      <section className="become-partner-form-commitment">

        <h2>Our Partnership Commitment</h2>

        <p>
          We Commit To Quality, Transparency, And Support.
          Our Team Helps Partners Understand Product Usage
          And Benefits. We Aim To Build Strong Market
          Presence Together.
        </p>

      </section>

    </main>
  );
}
