import { Link } from 'react-router-dom';
import { events } from '../events.js';

function Events() {
  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">MDC Siklab 2026</p>
        <h1>Show up and win for your Team.</h1>
        <p>Register for the games, and campus matchups that bring our community together.</p>
      </div>
      <section className="event-grid" aria-label="Upcoming events">
        {events.map((event) => (
          <article className={`event-card ${event.color}`} key={event.id}>
            <p className="event-date">{event.date}</p>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <div className="event-meta">
              <span>{event.time}</span>
              <span>{event.location}</span>
            </div>
            <Link className="text-link" to={`/events/${event.id}`}>View details <span aria-hidden="true">-&gt;</span></Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Events;
