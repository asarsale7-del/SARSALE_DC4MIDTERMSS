import { Link, useLocation } from 'react-router-dom';

function Confirmation() {
  const { state } = useLocation();
  const name = state?.name || 'there';
  const eventTitle = state?.eventTitle || 'your chosen event';

  return (
    <main className="page confirmation-page">
      <div className="confirmation-mark" aria-hidden="true">OK</div>
      <p className="eyebrow">You are on the list</p>
      <h1>See you there, {name}.</h1>
      <p>Your registration for <strong>{eventTitle}</strong> is confirmed. We will see you at the event.</p>
      <div className="confirmation-actions">
        <Link className="button button-primary" to="/events">Browse more events</Link>
        <Link className="text-link" to="/">Return Home</Link>
      </div>
    </main>
  );
}

export default Confirmation;
