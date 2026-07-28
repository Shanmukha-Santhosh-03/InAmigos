import React from 'react';
import { HERO_STATS } from '../data/siteData';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import './Hero.css';

function StatCounter({ target, suffix, label }) {
  const { ref, display } = useAnimatedCounter(target, suffix);
  return (
    <div className="hero__stat" ref={ref}>
      <h3 className="hero__stat-number">{display}</h3>
      <p className="hero__stat-label">{label}</p>
    </div>
  );
}

export default function Hero({ onDonate }) {
  return (
    <section id="home" className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <div className="trust-badge hero__badge">
          ✦ 80G Tax Exempted • Section 8 NGO
        </div>

        <h1 className="hero__title">
          Empowering Children,{' '}
          <span className="hero__title-accent">Building Brighter Futures</span>
        </h1>

        <p className="hero__subtitle">
          InAmigos Foundation works at the grassroots level to deliver quality
          education to underprivileged children through{' '}
          <strong>BachpanSala</strong>, restore eco-systems, and lead community
          development drives.
        </p>

        <div className="hero__ctas">
          <button
            className="btn btn-primary"
            onClick={() => onDonate('BachpanSala Education Initiative')}
          >
            Donate Now
          </button>
          <a href="#volunteers" className="btn btn-secondary hero__btn-secondary" style={{ color: "#fff" }}>
            Join as Volunteer
          </a>
        </div>

        <div className="hero__stats">
          {HERO_STATS.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
