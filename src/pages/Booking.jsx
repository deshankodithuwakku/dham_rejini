import React from "react";
import BookingForm from "../components/BookingForm";

export default function Booking() {
  return (
    <div className="booking-page">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <span className="section-badge">DIRECT RESERVATION</span>
            <h1 className="page-hero-title">BOOK YOUR JOURNEY</h1>
            <p className="page-hero-subtitle">
              Tell us your travel route, dates, and passenger count. We will prepare a personalized quotation directly through WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <BookingForm id="booking" />
    </div>
  );
}
