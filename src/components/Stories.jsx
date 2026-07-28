import React from 'react';
import { STORIES } from '../data/siteData';
import './Stories.css';

export default function Stories() {
  return (
    <section id="stories" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Impact Stories</span>
          <h2 className="section-title">Latest Updates & News</h2>
          <p className="section-desc">
            Read how volunteer efforts are creating long-term social change in
            rural communities.
          </p>
        </div>

        <div className="stories__grid">
          {STORIES.map((story, i) => (
            <div
              key={i}
              className={`story-card reveal reveal-d${(i % 3) + 1}`}
            >
              <div className="story-card__image">
                <img src={story.image} alt={story.title} loading="lazy" />
              </div>
              <div className="story-card__body">
                <h3 className="story-card__title">{story.title}</h3>
                <p className="story-card__desc">{story.desc}</p>
                <a href="#" className="story-card__link">
                  Read Full Story →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
