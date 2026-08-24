import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { events } from '../events.js';

function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: '', email: '', event: searchParams.get('event') || '' });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: '' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !form.email.includes('@')) nextErrors.email = 'Enter a valid email with an @ symbol.';
    if (!form.event) nextErrors.event = 'Choose an event to attend.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const selectedEvent = events.find((item) => item.id === form.event);
      navigate('/confirmation', { state: { name: form.name.trim(), eventTitle: selectedEvent.title } });
    }
  };

  return (
    <main className="page form-page">
      <div className="page-heading">
        <p className="eyebrow">Join MDC Siklab 2026</p>
        <h1>Claim your place on the team.</h1>
        <p>Register for a MDC Siklab activity and bring your school spirit with you.</p>
      </div>
      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Full name
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label htmlFor="email">Email address
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label htmlFor="event">Choose an event
          <select id="event" name="event" value={form.event} onChange={handleChange}>
            <option value="">Select an event</option>
            {events.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          {errors.event && <span className="field-error">{errors.event}</span>}
        </label>
        <button className="button button-primary" type="submit">Complete registration</button>
      </form>
    </main>
  );
}

export default Register;
