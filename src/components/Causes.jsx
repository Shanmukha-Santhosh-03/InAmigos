import React, { useEffect, useRef } from 'react';
import { CAUSES } from '../data/siteData';
import './Causes.css';

function ProgressBar({ percent }) {
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.width = `${percent}%`;
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div className="progress">
      <div className="progress__track">
        <div className="progress__fill" ref={barRef} style={{ width: 0 }} />
      </div>
      <div className="progress__meta">
        <span className="progress__raised">
          ₹{(percent * 500).toLocaleString()} Raised
        </span>
        <span className="progress__goal">Goal: ₹50,000 ({percent}%)</span>
      </div>
    </div>
  );
}

export default function Causes({ onDonate }) {
  return (
    <section id="causes" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Urgent Campaigns</span>
          <h2 className="section-title">Support Our Active Initiatives</h2>
          <p className="section-desc">
            Every contribution directly funds books, meals, tree saplings, and
            medical supplies for communities in need.
          </p>
        </div>

        <div className="causes__grid">
          {CAUSES.map((cause, i) => (
            <div
              key={cause.id}
              className={`cause-card reveal reveal-d${(i % 4) + 1}`}
            >
              <div className="cause-card__image">
                <img src={cause.image} alt={cause.title} loading="lazy" />
                <span className="cause-card__tag">{cause.tag}</span>
              </div>
              <div className="cause-card__body">
                <h3 className="cause-card__title">{cause.title}</h3>
                <p className="cause-card__desc">{cause.desc}</p>
                <ProgressBar percent={cause.percent} />
                <button
                  className="btn btn-primary cause-card__cta"
                  onClick={() => onDonate(cause.causeName)}
                >
                  {cause.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
