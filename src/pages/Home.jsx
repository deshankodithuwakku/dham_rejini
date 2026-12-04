import { assetUrl } from "../lib/assetUrl.js";
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, ShieldCheck, Clock, Award, Sparkles, Phone, CheckCircle } from "lucide-react";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import BusPhotoCollection from "../components/BusPhotoCollection";
import ServiceCard from "../components/ServiceCard";
import GalleryGrid from "../components/GalleryGrid";
import OwnerSection from "../components/OwnerSection";
import SectionHeading from "../components/SectionHeading";
import { specialHireServices } from "../data/services";
import { businessInfo } from "../data/business";

export default function Home() {
  return (
    <div className="home-page">
      {/* 1. Full-screen Hero */}
      <Hero />

      {/* 2. Horizontal Brand Marquee */}
      <Marquee />

      {/* 4. Dham Rejini Introduction */}
      <section className="intro-section section-spacing">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-text-col">
              <span className="section-badge">DEFINING PRIVATE HIRE EXCELLENCE</span>
              <h2 className="intro-title">
                DISTINGUISHED ROAD TRAVEL ACROSS SRI LANKA
              </h2>
              <p className="intro-paragraph desktop-copy">
                Dham Rejini Special Hire was conceived to elevate the standards of chartered bus travel in Sri Lanka. As a recognized VVIP Party Bus and Grand Luxury Limousine Edition, we provide high-profile corporate retreats, festive family gatherings, wedding party logistics, and long-distance island tours with unmatched energy and comfort.
              </p>
             
              <div className="intro-cta-row">
                <Link to="/about" className="btn-secondary">
                  <span>THE DHAM REJINI STORY</span>
                  <ArrowRight size={16} />
                </Link>
                <div className="intro-owner-stamp">
                  <ShieldCheck size={20} className="stamp-icon" />
                  <span>Managed by <strong>{businessInfo.ownerName}</strong></span>
                </div>
              </div>
            </div>

            <div className="intro-stats-col">
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <Compass size={28} />
                </div>
                <div className="stat-content">
                  <span className="stat-heading">Island-Wide Range</span>
                  <p className="stat-desc desktop-copy">Operates across all scenic routes, coastal highways, and mountain provinces.</p>
                  <p className="stat-desc mobile-copy">Island-wide routes and tours.</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <Clock size={28} />
                </div>
                <div className="stat-content">
                  <span className="stat-heading">Punctual Schedules</span>
                  <p className="stat-desc desktop-copy">Dedicated route planning with strict departure and arrival discipline.</p>
                  <p className="stat-desc mobile-copy">Reliable timing and planning.</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <Award size={28} />
                </div>
                <div className="stat-content">
                  <span className="stat-heading">Pristine Fleet Care</span>
                  <p className="stat-desc desktop-copy">Maintained in conjunction with Alankara Automotive engineering standards.</p>
                  <p className="stat-desc mobile-copy">Clean, maintained, and road-ready.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Authentic Bus Photo Collection */}
     



      {/* 6. Special Hire Services Preview */}
      <section className="services-section section-spacing">
        <div className="container">
          <SectionHeading
            badge="BESPOKE CHARTER SOLUTIONS"
            title="SPECIAL HIRE SERVICES"
            subtitle={
              <>
                <span className="desktop-copy">Tailored private transport options suited for your group's unique itinerary, safety priorities, and celebration needs.</span>
                <span className="mobile-copy">Choose the perfect private travel option.</span>
              </>
            }
          />

          <div className="services-grid">
            {specialHireServices.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="services-view-more">
            <Link to="/special-hire" className="btn-secondary">
              <span>EXPLORE ALL HIRE CATEGORIES</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    
      {/* 8. Gallery Preview */}
      <section className="gallery-preview-section section-spacing">
        <div className="container">
          <SectionHeading
            badge="VISUAL RECORD"
            title="DHAM REJINI IN FOCUS"
            subtitle="Explore our bus on scenic Sri Lankan highways, evening journeys, and upscale party arrivals."
          />

          <GalleryGrid initialLimit={6} />

          <div className="gallery-preview-footer">
            <Link to="/gallery" className="btn-secondary">
              <span>VIEW FULL GALLERY ARCHIVE</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Owner Section */}


      {/* 10. CTA Section */}
      <section className="cta-banner-section section-spacing">
        <div className="container">
          <div className="cta-banner-card">
            <div className="cta-banner-content">
              <span className="cta-badge">DIRECT QUOTATIONS • 24/7 WHATSAPP</span>
              <h2 className="cta-heading">PLAN YOUR NEXT JOURNEY WITH DHAM REJINI</h2>
              <p className="cta-sub desktop-copy">
                Secure your travel dates early. Contact Supun Wijesinghe directly on WhatsApp for route planning, vehicle inspection, or instant competitive pricing.
              </p>
              <p className="cta-sub mobile-copy">
                Reserve your dates and get a quick quote directly on WhatsApp.
              </p>
              <div className="cta-buttons">
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <Phone size={18} />
                  <span>START WHATSAPP CHAT: {businessInfo.primaryPhone}</span>
                </a>
                <Link to="/booking" className="btn-secondary">
                  <span>FILL BOOKING FORM</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
