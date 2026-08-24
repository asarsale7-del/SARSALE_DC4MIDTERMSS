import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="page home-page">
      <section className="hero">
        <p className="eyebrow">BSIT 3rd Year Student Organization</p>
        <h1>Meet, learn, and make something worth remembering.</h1>
        <p className="hero-copy">EventHub brings our community's workshops, socials, and campus moments into one place.</p>
        <Link className="button button-primary" to="/events">Explore events</Link>
      </section>
      <section className="home-note">
        <p className="eyebrow">Your next good idea</p>
        <h2>Could start with showing up.</h2>
        <p>Browse the calendar, find your people, and reserve a seat in a few clicks.</p>
      </section>
    </main>
  );
}

export default Home;
