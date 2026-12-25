import React from "react";
import "./AboutCompany.css";
import Link from "next/link";

const AboutCompany = () => {
  return (
    <>
      {/* Start About Us Section */}
      <section id="home-pride-about-section">
        <div className="home-pride-about-row">
          <div className="home-pride-about-visual">
            <img
              className="home-pride-about-image"
              src="/uploads/site/e07279-Vision-1536x1013-2.webp"
              alt="Home Pride tile adhesive in a modern bathroom"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="home-pride-about-content">
            <p className="home-pride-about-eyebrow">About Company</p>
            <h2 className="home-pride-about-title">
              From Vision to Perfection
            </h2>
            <hr className="home-pride-about-dots" />
            <p className="home-pride-about-copy">
              Home Pride is a trusted tile adhesive manufacturer focused on quality and performance.
              Today, we are growing among reliable tile adhesive manufacturers in India because we
              combine research with practical site knowledge. Every tile adhesive solution we produce
              goes through strict quality checks. Moreover, our tile adhesive chemical is tested for
              strength, slip resistance, and durability. Because of this process, customers receive
              consistent results. Instead of offering generic products, we understand project needs
              first. Then, we recommend the right tile adhesive for the surface and tile type.
              Consequently, installers achieve better bonding and smoother alignment.
            </p>
            <Link
              className="home-pride-about-button"
              href="/tile-adhesive-homepride-about"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
      {/* End About Us Section */}
    </>
  );
};

export default AboutCompany;