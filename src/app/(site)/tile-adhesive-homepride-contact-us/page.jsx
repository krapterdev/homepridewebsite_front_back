'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import './contact.css';

export default function ContactPage() {
  const router = useRouter();
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      router.push('/');
    }, 2500);
    return () => clearTimeout(timer);
  }, [submitted, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setStatus('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', data }),
      });
      if (res.ok) {
        setSubmitted(true);
        setStatus('Thank you! Your inquiry has been submitted. Redirecting to home page...');
        form.reset();
      } else {
        setStatus('Something went wrong. Please try again.');
      }
    } catch {
      setStatus('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="hp-contact-page">
      {/* SECTION 1: HERO INTRO */}
      <section className="hp-contact-hero">
        <div className="hp-contact-container">
          <p className="hp-contact-eyebrow">Contact Us</p>
          <h1>Home Pride Tile Adhesive Contact</h1>
          <div className="hp-contact-divider" aria-hidden="true" />
          <p>
            Use the Home Pride Tile Adhesive Contact page to get in touch with us.
            We help customers, dealers, and business partners with quick support.
            Our team responds to product inquiries and business requests.
          </p>
          <p>Reach out to us for reliable assistance.</p>
        </div>
      </section>

      {/* SECTION 2: IMAGE + CONTACT DETAILS + FORM */}
      <section className="hp-contact-main">
        <div className="hp-contact-container hp-contact-grid">
          <div className="hp-contact-visual-card">
            <div className="hp-contact-illustration">
              <img
                src="/uploads/site/contact-us.webp"
                alt="Home Pride Tile Adhesive Contact Us"
               loading="lazy" decoding="async"/>
            </div>

            <div className="hp-contact-details-box">
              <h2>Let&apos;s Build Something Strong Together</h2>
              <p className="hp-contact-details-lead">
                Have a project in mind? Whether you&apos;re a builder, contractor,
                architect, or homeowner, we&apos;re here to help you find the perfect
                tile fixing, wall finishing, and waterproofing solution for your needs.
              </p>

              <div className="hp-contact-meta-list">
                <div className="hp-contact-meta-item">
                  <h3>OUR ADDRESS:</h3>
                  <p>
                    49/92, Site 4, Sahibabad Industrial Area Site 4, Sahibabad,
                    Ghaziabad, Uttar Pradesh 201010
                  </p>
                </div>
                <div className="hp-contact-meta-item">
                  <h3>OUR MAILBOX:</h3>
                  <a href="mailto:inquiry@homepride.in">inquiry@homepride.in</a>
                </div>
                <div className="hp-contact-meta-item">
                  <h3>OUR PHONE:</h3>
                  <a href="tel:1800111818">1 800 111818</a>
                </div>
              </div>
            </div>
          </div>

          <div className="hp-contact-form-card">
            <h2>Send Us Your Inquiry</h2>
            <form className="hp-contact-form" onSubmit={handleSubmit}>
              <div className="hp-contact-field">
                <label htmlFor="hp-contact-name">
                  Full Name <span className="hp-contact-required">*</span>
                </label>
                <input
                  id="hp-contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Full Name"
                  autoComplete="name"
                />
              </div>

              <div className="hp-contact-field">
                <label htmlFor="hp-contact-phone">
                  Phone No <span className="hp-contact-required">*</span>
                </label>
                <input
                  id="hp-contact-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone No"
                  autoComplete="tel"
                />
              </div>

              <div className="hp-contact-field">
                <label htmlFor="hp-contact-email">
                  Email <span className="hp-contact-required">*</span>
                </label>
                <input
                  id="hp-contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  autoComplete="email"
                />
              </div>

              <div className="hp-contact-field">
                <label htmlFor="hp-contact-language">Language</label>
                <select id="hp-contact-language" name="language" defaultValue="">
                  <option value="">Select Your Language</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="hp-contact-field">
                <label htmlFor="hp-contact-inquiry">Write Your inquiry</label>
                <textarea
                  id="hp-contact-inquiry"
                  name="message"
                  rows={4}
                  placeholder="Write Your inquiry"
                />
              </div>

              <label className="hp-contact-terms">
                <input
                  type="radio"
                  name="termsAccepted"
                  value="I Agree To All Terms And Conditions*"
                  required
                />
                <span>I Agree To All Terms And Conditions*</span>
              </label>

              <button
                type="submit"
                disabled={submitting || submitted}
                className="hp-contact-submit"
                style={{
                  cursor: submitting || submitted ? 'not-allowed' : 'pointer',
                  opacity: submitting || submitted ? 0.65 : 1,
                }}
              >
                {submitting ? 'Submitting...' : submitted ? 'Submitted!' : 'Submit Form'}
              </button>

              {status && (
                <p
                  role="status"
                  style={{
                    margin: '4px 0 0',
                    color: submitted ? '#15803d' : '#b91c1c',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 3: ADDITIONAL CONTACT INFORMATION */}
      <section className="hp-contact-info-section">
        <div className="hp-contact-container hp-contact-info-grid">
          <article className="hp-contact-info-card">
            <h2>How to Contact Home Pride Tile Adhesive</h2>
            <p>Use any of the following options:</p>
            <ul>
              <li>Contact form on this page</li>
              <li>Phone support during business hours</li>
              <li>Email communication for detailed queries</li>
            </ul>
            <p>Choose the method that suits you best.</p>
          </article>

          <article className="hp-contact-info-card">
            <h2>Contact Us for Product and Business Inquiries</h2>
            <p>You can contact us for:</p>
            <ul>
              <li>Tile adhesive product details</li>
              <li>Dealer and distributor inquiries</li>
              <li>Technical support and guidance</li>
              <li>Order-related questions</li>
              <li>General company information</li>
            </ul>
            <p>Our team ensures timely responses.</p>
          </article>

          <article className="hp-contact-info-card">
            <h2>Get in Touch With Home Pride Tile Adhesive</h2>
            <p>
              The Home Pride Tile Adhesive Contact team supports you at every step.
              We answer questions about products, pricing, and partnerships. Our goal
              is to provide clear and helpful information.
            </p>
            <p>We value fast and professional communication.</p>
          </article>

          <article className="hp-contact-info-card">
            <h2>Visit Our Office or Manufacturing Unit</h2>
            <p>
              The Home Pride Tile Adhesive Contact page also helps you plan a visit.
              Our office and manufacturing unit welcome business discussions. Please
              contact us in advance to schedule a visit.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
