
'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { getSiteUrl } from '@/lib/siteUrl';
import './Footer.css';
const logo = '/logo.webp';
const footerprodectimg1 = 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/24573719-999.jpg';
const footerprodectimg2 = 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/ee6b26d2-1005-Front.png';


const Footer = () => {

  useEffect(() => {
    const hpScrollButton = document.querySelector(".hp-scroll-top");

    if (!hpScrollButton) return;

    function hpUpdateScrollButton() {
      if (window.scrollY > 250) {
        hpScrollButton.classList.add("hp-scroll-top-visible");
      } else {
        hpScrollButton.classList.remove("hp-scroll-top-visible");
      }
    }

    hpScrollButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
      });
    });

    window.addEventListener("scroll", hpUpdateScrollButton, {
      passive: true
    });
    hpUpdateScrollButton();

    return () => {
      window.removeEventListener("scroll", hpUpdateScrollButton);
    };

  }, []);

  return (
    <>
      {/* start chatbot or scroller section */}
      <div className="hp-floating-actions">
        {/* WhatsApp Chatbot Image */}
        <a
          className="hp-floating-chatbot"
          href="https://api.whatsapp.com/send/?phone=8810655337&text=Hi&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat with us"
        >
          <img
            src="/uploads/site/babdc5-AJ-POP-UP-4-1.webp"
            alt="Chat with Home Pride"
            width="120"
            height="120"
           loading="lazy" decoding="async"/>
        </a>
        {/* Scroll To Top Button */}
        <button
          type="button"
          className="hp-scroll-top"
          aria-label="Scroll to top"
          title="Back to top"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
              ).matches ? "auto" : "smooth"
            });
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="23"
            height="23"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 19V5M5 12l7-7 7 7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {/* end chatbot or scroller section */}
      {/* start footer section */}
      <footer className="hp-footer-red" itemScope itemType="http://schema.org/WPFooter">
        <div className="hp-footer-grid">
          {/* BRAND */}
          <div className="hp-footer-brand">
            <Link
              className="hp-footer-logo-box"
              href="/"
              aria-label="Home Pride Home"
            >
              {/* Replace this text logo with your exact logo image URL */}
              <img
                src={logo.src || logo}
                alt="Home Pride Adhesive logo"
                width="320"
                height="108"
                style={{ width: '100%', maxWidth: '320px', height: 'auto', maxHeight: '100%', objectFit: 'contain' }}
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="hp-footer-brand-description">
              We Turn Your Ideas Into Reality. Our Mission Is To
              Deliver Innovative, Durable, And Aesthetically Strong
              Tile Fixing And Surface Finishing Solutions That
              Redefine Construction Quality.
            </p>
            <div className="hp-footer-socials">
              <a className="hp-footer-social" href="https://www.facebook.com/people/Home-Pride-Tile-Adhesive-Pvt-Ltd/61591519445511/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
              </a>
              <a className="hp-footer-social" href="https://www.instagram.com/home.pride.adhesive/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a className="hp-footer-social" href="https://x.com/HPAdhesive" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a className="hp-footer-social" href="https://www.youtube.com/@HomePrideAdhesivePvt.Ltd." target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a className="hp-footer-social" href="https://in.linkedin.com/company/home-pride" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a className="hp-footer-social" href="https://ca.pinterest.com/homeprideadhesivepvtltd/?invite_code=73a88a635754400b84997b7ed59a7c80&sender=962433520276514569" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z"/></svg>
              </a>
            </div>
          </div>
          {/* CONTACTS */}
          <div className="hp-footer-column">
            <h3 className="hp-footer-heading">Contacts</h3>
            <ul className="hp-footer-contact-list">
              <li className="hp-footer-contact-item">
                <span className="hp-footer-contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
                </span>
                <span>
                  49/92 Site 4 Sahibabad Industrial Area,
                  Ghaziabad, Uttar Pradesh - 201010
                </span>
              </li>
              <li className="hp-footer-contact-item">
                <span className="hp-footer-contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <Link href="mailto:Inquiry@homepride.in">
                  Inquiry@homepride.in
                </Link>
              </li>
              <li className="hp-footer-contact-item">
                <span className="hp-footer-contact-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>
                </span>
                <Link href="tel:1800111818">1800111818</Link>
              </li>
            </ul>
          </div>
          {/* IMPORTANT LINKS */}
          <div className="hp-footer-column">
            <h3 className="hp-footer-heading">Important Links</h3>
            <ul className="hp-footer-links">
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/tile-adhesive-latest-product-trending-information">
                  Blogs Artical
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/shop">
                  TDS Report PDF Download
                </Link>
              </li>
              <li>
                <a className="hp-footer-link" href="/pdf/Catalogue.pdf" target="_blank" rel="noopener noreferrer">
                  Tile Adhesive Catalogue
                </a>
              </li>
              <li>
                <a className="hp-footer-link" href="/pdf/Grout Shades Card.pdf" target="_blank" rel="noopener noreferrer">
                  Grout Colour Shades Card
                </a>
              </li>
              <li>
                <a className="hp-footer-link" href="/pdf/Epoxy Shades Card.pdf" target="_blank" rel="noopener noreferrer">
                  Epoxy Colour Shade Card
                </a>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/return-policy">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/shipping-policy">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>
          {/* OUR TOOLS */}
          <div className="hp-footer-column hp-footer-tools">
            <h3 className="hp-footer-heading">Our Tools</h3>
            <ul className="hp-footer-links">
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/grout-calculater">
                  Grout Calculator
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/wall-plaster-calculator">
                  Wall Plaster Calculator
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/wall-putty-quantity-calculator">
                  Wall Putty Calculator
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/tile-joint-grout-visualizer">
                  Tile Joint Filler Visualizer
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/tile-adhesive-quantity-coverage-calculator">
                  Calculate Adhesive Coverage
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/grout-filler-coverage-calculator">
                  Tile Grout Coverage Calculator
                </Link>
              </li>
              <li>
                <Link prefetch={false} className="hp-footer-link" href="/tile-adhesive-recommender">
                  Tile Adhesive Recommender Tool
                </Link>
              </li>
            </ul>
          </div>
          {/* ADHESIVE PRODUCTS */}
          <div className="hp-footer-column hp-footer-products-column">
            <h3 className="hp-footer-heading">Adhesive Product</h3>
            <div className="hp-footer-products">
              <Link
                prefetch={false}
                className="hp-footer-product"
                href="/product/tile-adhesive/home-pride-999-tile-adhesive"
              >
                <div className="hp-footer-product-image-wrap">
                  <img
                    className="hp-footer-product-image"
                    src={footerprodectimg1.src || footerprodectimg1}
                    alt="Home Pride 999 Tile Adhesive"
                    width="180"
                    height="165"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="hp-footer-product-info">
                  <span className="hp-footer-product-title">
                    Home Pride 999 Tile Adhesive
                  </span>
                </div>
              </Link>
              <Link
                prefetch={false}
                className="hp-footer-product"
                href="/product/tile-adhesive/home-pride-1005-type-3-cement-based-tile-adhesive"
              >
                <div className="hp-footer-product-image-wrap">
                  <img
                    className="hp-footer-product-image"
                    src={footerprodectimg2.src || footerprodectimg2}
                    alt="Home Pride 1005 – Type 3 Cement-Based Tile Adhesive"
                    width="180"
                    height="165"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="hp-footer-product-info">
                  <span className="hp-footer-product-title">
                    Home Pride 1005 – Type 3 Cement-Based Tile Adhesive
                  </span>
                </div>
              </Link>
            </div>
            <Link href="https://play.google.com/store" aria-label="Get it on Google Play">
              <img
                className="hp-footer-play"
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                width="235"
                height="91"
                loading="lazy"
                decoding="async"
              />
            </Link>
          </div>
        </div>
      </footer>
      <div className="copyright-footer-section">
        <p className="copy-right-text">
          Copyright © 2026 {getSiteUrl().replace(/^https?:\/\//, '')} All Rights Reserved.
        </p>
        <Link href="/tile-adhesive-homepride-about" className="copy-right-text">Terms of use</Link>
      </div>
      {/* end footer section */}
    </>
  );
};

export default Footer;
