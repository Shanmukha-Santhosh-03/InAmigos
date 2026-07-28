import React, { useState } from 'react';
import { VOLUNTEERS } from '../data/siteData';
import './Volunteers.css';

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Education', value: 'education' },
  { label: 'Environment', value: 'environment' },
  { label: 'Operations', value: 'operations' },
];

export default function Volunteers() {
  const [active, setActive] = useState('all');

  const filtered =
    active === 'all'
      ? VOLUNTEERS
      : VOLUNTEERS.filter((v) => v.category === active);

  return (
    <section id="volunteers" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Our Team</span>
          <h2 className="section-title">Meet Our Dedicated Volunteers</h2>
          <p className="section-desc">
            Passionate students, professionals, and community leaders driving
            change in every state.
          </p>
        </div>

        <div className="vol-filters reveal">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`vol-filter ${active === f.value ? 'vol-filter--active' : ''}`}
              onClick={() => setActive(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="vol-grid">
          {filtered.map((vol, i) => (
            <div
              key={vol.name}
              className={`vol-card reveal reveal-d${(i % 3) + 1}`}
            >
              <div className="vol-card__avatar">
                <img src={vol.image} alt={vol.name} loading="lazy" />
              </div>
              <h3 className="vol-card__name">{vol.name}</h3>
              <p className="vol-card__role">{vol.role}</p>
              <a
                href={vol.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="vol-card__linkedin"
                aria-label={`${vol.name} LinkedIn`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
