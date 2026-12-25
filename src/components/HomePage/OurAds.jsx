import React from "react";
import "./OurAds.css";

const OurAds = () => {
  return (
    <>
      {/* start video section */}
      <section className="hp-video-section">
        <div className="hp-video-heading">
          <span className="hp-label">OUR ADS</span>
          <h2>Experience the Power of Perfect Bonding - Watch Our Pride Ad!</h2>
          <div className="hp-heading-line"></div>
        </div>
        <div className="hp-video-banner">
          <iframe
            src="https://www.youtube.com/embed/Fnczq8yleyc?start=3&rel=0"
            title="Home Pride Advertisement"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
      {/* end video section */}
    </>
  );
};

export default OurAds;

