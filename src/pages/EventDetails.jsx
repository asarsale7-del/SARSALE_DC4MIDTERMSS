import { Link, useParams } from 'react-router-dom';
import { events } from '../events.js';

function EventDetails() {
  const { id } = useParams();
  const event = events.find((item) => item.id === id);

  if (!event) {
    return (
      <main className="page empty-state">
        <p className="eyebrow">404</p>
        <h1>That event wandered off.</h1>
        <Link className="text-link" to="/events">Back to all events</Link>
      </main>
    );
  }

  return (
    <main className="page detail-page">
      <Link className="back-link" to="/events">&lt;- All events</Link>
      <section className={`detail-panel ${event.color}`}>
        <p className="event-date">{event.date}</p>
        <h1>{event.title}</h1>
        <p className="detail-description">{event.description}</p>
        <div className="detail-facts">
          <div><span>When</span><strong>{event.time}</strong></div>
          <div><span>Where</span><strong>{event.location}</strong></div>
        </div>
        <Link className="button button-dark" to={`/register?event=${event.id}`}>Register for this event</Link>
      </section>
    </main>
  );
}

export default EventDetails;
