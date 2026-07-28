import React from 'react';
import { GALLERY_ITEMS } from '../data/siteData';
import './Gallery.css';

export default function Gallery({ onLightbox }) {
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Visual Proof</span>
          <h2 className="section-title">Ground Activity Photo Showcase</h2>
          <p className="section-desc">
            Click any photo to view in high resolution. Photos from our teaching
            drives, tree planting, food distribution, and clothes drives.
          </p>
        </div>

        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`gallery__item reveal reveal-d${(i % 3) + 1}`}
              onClick={() => onLightbox(item)}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery__overlay">
                <h4 className="gallery__overlay-title">{item.title}</h4>
                <p className="gallery__overlay-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
