import React from 'react';
import { ABOUT_FEATURES } from '../data/siteData';
import './About.css';

export default function About({ onDonate }) {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid reveal">
          <div className="about__image-wrap">
            <img
              src="/images/1743051438.jpg"
              alt="InAmigos ground field operations"
              className="about__image"
              loading="lazy"
            />
            <div className="about__badge">
              <span className="about__badge-number">5+</span>
              <div>
                <p className="about__badge-title">Years of Impact</p>
                <p className="about__badge-sub">Verified Section 8 NGO</p>
              </div>
            </div>
          </div>

          <div className="about__content">
            <span className="section-label">Who We Are</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Bridging Compassion & Real Ground Impact
            </h2>
            <p className="about__text">
              InAmigos Foundation is a non-profit youth organization committed to
              grassroots transformation across education, environmental
              sustainability, and humanitarian relief.
            </p>

            <div className="about__features">
              {ABOUT_FEATURES.map((feat) => (
                <div key={feat.title} className="about__feature">
                  <div className="about__feature-dot" />
                  <div>
                    <h4 className="about__feature-title">{feat.title}</h4>
                    <p className="about__feature-desc">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn btn-secondary"
              onClick={() => onDonate('General Foundation Growth')}
            >
              Read Transparency Reports
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
