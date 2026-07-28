import React from 'react';
import { EVENTS } from '../data/siteData';
import './Events.css';

export default function Events({ onDonate }) {
  return (
    <section id="events" className="section events">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Get Involved</span>
          <h2 className="section-title">Upcoming & Past Events</h2>
          <p className="section-desc">
            Join our weekend drives or participate in awareness workshops near
            your area.
          </p>
        </div>

        <div className="events__grid">
          {EVENTS.map((event, i) => (
            <div
              key={i}
              className={`event-card reveal reveal-d${(i % 2) + 1}`}
            >
              <div className="event-card__image">
                <img src={event.image} alt={event.title} loading="lazy" />
                <div className="event-card__date">
                  <span className="event-card__day">{event.day}</span>
                  <span className="event-card__month">{event.month}</span>
                  <span className="event-card__year">{event.year}</span>
                </div>
              </div>
              <div className="event-card__body">
                <h3 className="event-card__title">{event.title}</h3>
                <p className="event-card__desc">{event.desc}</p>
                <button
                  className="btn btn-secondary"
                  onClick={() => onDonate(event.causeName)}
                >
                  Register to Attend
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
