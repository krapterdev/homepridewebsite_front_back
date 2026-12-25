'use client';

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import "./NewsLetter.css";

const NewsLetter = () => {
  const router = useRouter();
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const mobileInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const mobileErrorRef = useRef(null);
  const emailErrorRef = useRef(null);
  const messageRef = useRef(null);
  const submitButtonRef = useRef(null);
  const statsRef = useRef(null);

  const [mobileValue, setMobileValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [mobileInvalid, setMobileInvalid] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [mobileErrorText, setMobileErrorText] = useState("");
  const [emailErrorText, setEmailErrorText] = useState("");
  const [messageText, setMessageText] = useState("");
  const [messageVisible, setMessageVisible] = useState(false);
  const [messageError, setMessageError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      router.push("/");
    }, 2500);
    return () => clearTimeout(timer);
  }, [submitted, router]);

  // Counter state
  const countersRef = useRef([]);
  const countersStartedRef = useRef(false);
  const [counterValues, setCounterValues] = useState(["0+", "0+", "0+", "0+"]);

  const COUNTERS = [
    { target: 2500, suffix: "+", label: "Dealer Network" },
    { target: 25, suffix: "+", label: "Years of Experience" },
    { target: 10, suffix: "+", label: "Awards Winning" },
    { target: 7, suffix: "+", label: "Plants All Over India" }
  ];

  /* ===== Validation helpers ===== */
  const validEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  };

  const showError = (which, text) => {
    if (which === "mobile") {
      setMobileInvalid(true);
      setMobileErrorText(text);
    } else {
      setEmailInvalid(true);
      setEmailErrorText(text);
    }
  };

  const clearError = (which) => {
    if (which === "mobile") {
      setMobileInvalid(false);
      setMobileErrorText("");
    } else {
      setEmailInvalid(false);
      setEmailErrorText("");
    }
  };

  const hideMessage = () => {
    setMessageText("");
    setMessageVisible(false);
    setMessageError(false);
  };

  /* ===== Input handlers ===== */
  const handleMobileInput = (e) => {
    const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
    setMobileValue(cleaned);
    clearError("mobile");
    hideMessage();
  };

  const handleEmailInput = (e) => {
    setEmailValue(e.target.value);
    clearError("email");
    hideMessage();
  };

  const handleMobileBlur = () => {
    if (mobileValue.length > 0 && !/^[6-9]\d{9}$/.test(mobileValue)) {
      showError("mobile", "Enter a valid 10-digit Indian mobile number.");
    }
  };

  const handleEmailBlur = () => {
    const trimmed = emailValue.trim();
    if (trimmed && !validEmail(trimmed)) {
      showError("email", "Please enter a valid email address.");
    }
  };

  /* ===== Submit handler ===== */
  const handleSubmit = async (event) => {
    event.preventDefault();

    clearError("mobile");
    clearError("email");
    hideMessage();

    const mobile = mobileValue.trim();
    const email = emailValue.trim();

    let isValid = true;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      showError("mobile", "Enter a valid 10-digit Indian mobile number.");
      isValid = false;
    }

    if (!validEmail(email)) {
      showError("email", "Please enter a valid email address.");
      isValid = false;
    }

    if (!isValid) {
      // Focus first invalid input
      if (mobileInvalid && mobileInputRef.current) {
        mobileInputRef.current.focus();
      } else if (emailInvalid && emailInputRef.current) {
        emailInputRef.current.focus();
      } else if (mobileInputRef.current) {
        mobileInputRef.current.focus();
      }
      return;
    }

    if (submitting || submitted) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", data: { mobile, email } }),
      });
      if (res.ok) {
        setSubmitted(true);
        setMessageText(
          "Submitted successfully! Thank you for subscribing to Home Pride. Redirecting to home page..."
        );
        setMessageVisible(true);
        setMessageError(false);

        setMobileValue("");
        setEmailValue("");
        clearError("mobile");
        clearError("email");
      } else {
        setMessageText("Something went wrong. Please try again.");
        setMessageVisible(true);
        setMessageError(true);
      }
    } catch {
      setMessageText("Network error. Please try again.");
      setMessageVisible(true);
      setMessageError(true);
    } finally {
      setSubmitting(false);
    }
  };

  /* ===== Counter animation ===== */
  const animateCounter = (counter, index) => {
    const target = counter.target;
    const suffix = counter.suffix || "";
    const duration = 1800;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(target * easedProgress);

      setCounterValues((prev) => {
        const next = [...prev];
        next[index] = currentValue.toLocaleString("en-IN") + suffix;
        return next;
      });

      if (progress < 1) {
        window.requestAnimationFrame(updateCounter);
      } else {
        setCounterValues((prev) => {
          const next = [...prev];
          next[index] = target.toLocaleString("en-IN") + suffix;
          return next;
        });
      }
    };

    window.requestAnimationFrame(updateCounter);
  };

  const startCounters = () => {
    if (countersStartedRef.current) return;
    countersStartedRef.current = true;
    COUNTERS.forEach((counter, index) => {
      animateCounter(counter, index);
    });
  };

  /* ===== Set up IntersectionObserver for counters ===== */
  useEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startCounters();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(statsEl);

      return () => observer.disconnect();
    } else {
      startCounters();
    }
  }, []);

  return (
    <>
      {/* start forn and counter section */}
      <section className="hp-news-section" ref={sectionRef}>
        {/* Newsletter Hero */}
        <div className="hp-news-hero">
          <div className="hp-news-container">
            <div className="hp-news-grid">
              <div className="hp-news-intro">
                <p className="hp-news-kicker">
                  BUILD STRONG, BEAUTIFUL SPACES WITH
                </p>
                <h2 className="hp-news-heading">Home Pride!</h2>
                <p className="hp-news-description">
                  Strong Spaces Begin With Strong Bonding. With Our
                  Advanced Tile Adhesive Solution, Tiles Remain Secure
                  For Years. Additionally, Wall Putty And Waterproofing
                  Systems Complete The Surface Preparation Process.
                </p>
              </div>
              <div className="hp-news-form-wrap">
                <form className="hp-news-form" noValidate onSubmit={handleSubmit} ref={formRef}>
                  <div className="hp-news-field">
                    <input
                      className={
                        "hp-news-input hp-news-mobile" +
                        (mobileInvalid ? " hp-news-invalid" : "")
                      }
                      type="tel"
                      name="mobile"
                      placeholder="Enter Mobile Number"
                      aria-label="Enter Mobile Number"
                      aria-invalid={mobileInvalid ? "true" : undefined}
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={10}
                      required
                      value={mobileValue}
                      onChange={handleMobileInput}
                      onBlur={handleMobileBlur}
                      ref={mobileInputRef}
                    />
                    <p
                      className={
                        "hp-news-error hp-news-mobile-error" +
                        (mobileErrorText ? " hp-news-error-visible" : "")
                      }
                    >
                      {mobileErrorText || "Please enter a valid 10-digit mobile number."}
                    </p>
                  </div>
                  <div className="hp-news-field">
                    <input
                      className={
                        "hp-news-input hp-news-email" +
                        (emailInvalid ? " hp-news-invalid" : "")
                      }
                      type="email"
                      name="email"
                      placeholder="Enter Email Id"
                      aria-label="Enter Email Id"
                      aria-invalid={emailInvalid ? "true" : undefined}
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={emailValue}
                      onChange={handleEmailInput}
                      onBlur={handleEmailBlur}
                      ref={emailInputRef}
                    />
                    <p
                      className={
                        "hp-news-error hp-news-email-error" +
                        (emailErrorText ? " hp-news-error-visible" : "")
                      }
                    >
                      {emailErrorText || "Please enter a valid email address."}
                    </p>
                  </div>
                  <div className="hp-news-submit-wrap">
                    <button
                      className="hp-news-submit"
                      type="submit"
                      ref={submitButtonRef}
                      disabled={submitting || submitted}
                      style={{
                        opacity: submitting || submitted ? 0.65 : 1,
                        cursor: submitting || submitted ? "not-allowed" : "pointer",
                      }}
                    >
                      {submitting ? "Submitting..." : submitted ? "Submitted!" : "Subscribe"}
                    </button>
                  </div>
                  <p
                    className={
                      "hp-news-message" +
                      (messageVisible ? " hp-news-message-visible" : "") +
                      (messageError ? " hp-news-message-error" : "")
                    }
                    role="status"
                    aria-live="polite"
                    ref={messageRef}
                  >
                    {messageText}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* Animated Statistics */}
        <div className="hp-news-stats" ref={statsRef}>
          <div className="hp-news-stats-grid">
            {COUNTERS.map((counter, index) => (
              <div className="hp-news-stat" key={index}>
                <span
                  className="hp-news-stat-number"
                  data-hp-target={counter.target}
                  data-hp-suffix={counter.suffix}
                  ref={(el) => (countersRef.current[index] = el)}
                >
                  {counterValues[index]}
                </span>
                <p className="hp-news-stat-label">{counter.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* end forn and counter section */}
    </>
  );
};

export default NewsLetter;
 
