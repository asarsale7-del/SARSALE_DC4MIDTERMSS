import { Link } from 'react-router-dom';

function ThankYou() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Thank You!</h1>
      <p>Your message has been received. We'll get back to you soon.</p>
      <Link to="/" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
        ← Back to Home
      </Link>
    </div>
  );
}

export default ThankYou;
