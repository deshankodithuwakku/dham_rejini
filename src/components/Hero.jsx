import { assetUrl } from "../lib/assetUrl.js";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Image as ImageIcon, Sparkles } from "lucide-react";
import { businessInfo } from "../data/business";

const heroPhotos = [
  assetUrl("assets/images/hero-upload/hero-01.jpg"),
  assetUrl("assets/images/hero-upload/hero-02.jpg"),
  assetUrl("assets/images/hero-upload/hero-03.jpeg"),
];

export default function Hero() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % heroPhotos.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" aria-label="Dham Rejini Hero Showcase">
      <div className="hero-background-container" aria-hidden="true">
        {heroPhotos.map((photo, index) => (
          <img
            key={photo}
            src={photo}
            alt=""
            className={`hero-image ${index === activePhoto ? "hero-image-active" : ""}`}
          />
        ))}
        <div className="hero-overlay" />
        <div className="hero-photo-indicators">
          {heroPhotos.map((photo, index) => (
            <button
              key={`indicator-${photo}`}
              type="button"
              className={index === activePhoto ? "active" : ""}
              aria-label={`Show hero photo ${index + 1}`}
              onClick={() => setActivePhoto(index)}
            />
          ))}
        </div>
      </div>

      <div className="container hero-content-container">
        <div className="hero-layout-single">
          {/* Main Hero Branding & Actions */}
          <div className="hero-text-content">
            <div className="hero-badge">
              <Sparkles size={15} />
              <span>SRI LANKA'S PREMIER VVIP PARTY BUS</span>
            </div>

            <div className="hero-logo-container">
              <img
                src={assetUrl("assets/images/dham-rejini-logo.png")}
                alt="Dham Rejini Official Logo"
                className="hero-logo-img"
              />
            </div>

            <h1 className="hero-title">
              <span className="hero-brand">{businessInfo.brandName}</span>
              <span className="hero-subbrand">{businessInfo.businessType}</span>
            </h1>

            <p className="hero-tagline">“{businessInfo.heroTagline}”</p>
            <p className="hero-secondary-text">{businessInfo.heroSecondary}</p>

            <div className="hero-cta-group">
              <Link
                to="/booking"
                className="btn-primary hero-btn-main"
                id="hero-book-now"
              >
                <span>BOOK NOW</span>
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/gallery" className="btn-secondary hero-btn-sub">
                <ImageIcon size={18} />
                <span>VIEW GALLERY</span>
              </Link>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
}
