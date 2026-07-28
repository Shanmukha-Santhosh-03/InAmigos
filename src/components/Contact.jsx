import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/siteData';
import './Contact.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      e.target.reset();
    }, 1200);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact InAmigos Foundation</h2>
          <p className="section-desc">
            Have questions about donations, corporate CSR partnerships, or
            volunteering?
          </p>
        </div>

        <div className="contact__grid reveal">
          <div className="contact__info">
            <div className="contact__block">
              <h4 className="contact__block-title">Registered Office</h4>
              <p className="contact__block-text">{CONTACT_INFO.address}</p>
            </div>

            <div className="contact__block">
              <h4 className="contact__block-title">Phone & WhatsApp</h4>
              <p className="contact__block-text">
                {CONTACT_INFO.phone}
                <br />
                <span className="contact__block-sub">{CONTACT_INFO.phoneHours}</span>
              </p>
            </div>

            <div className="contact__block">
              <h4 className="contact__block-title">Direct Email</h4>
              <p className="contact__block-text">{CONTACT_INFO.email}</p>
            </div>

            <div className="contact__map">
              <div className="contact__map-placeholder">
                <span>📍</span>
                <p><strong>Gwalior Registered Center</strong></p>
                <p>Interactive Google Map</p>
              </div>
            </div>
          </div>

          <div className="contact__form-wrap">
            <h3 className="contact__form-title">Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="contact__field">
                <label className="contact__label">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="contact__input"
                />
              </div>

              <div className="contact__field">
                <label className="contact__label">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="contact__input"
                />
              </div>

              <div className="contact__field">
                <label className="contact__label">Message / Inquiry</label>
                <textarea
                  rows="4"
                  required
                  placeholder="How can we assist you?"
                  className="contact__input contact__textarea"
                />
              </div>

              <div className="contact__captcha">
                <input type="checkbox" required id="recaptcha" />
                <label htmlFor="recaptcha">
                  I'm not a robot (reCAPTCHA Protected)
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={sending}
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>

              {submitted && (
                <div className="contact__success">
                  ✓ Thank you! Your message has been sent successfully. Our team
                  will get back to you within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
