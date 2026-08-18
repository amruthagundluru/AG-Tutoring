import { useState } from 'react';
import './Contact.css';

const initialForm = {
  parentName: '',
  studentName: '',
  grade: '',
  subject: '',
  email: '',
  phone: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.parentName.trim()) next.parentName = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter an email address.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.subject) next.subject = 'Please select a subject.';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let's find the right tutor for your student</h1>
          <p className="page-hero-sub">
            Fill out the form and our team will reach out within one business day
            to schedule a free consultation.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="form-success">
                Thanks! Your request has been received — we'll be in touch within one business day.
              </div>
            )}

            <div className="form-row">
              <label>
                Parent / Guardian Name
                <input
                  type="text"
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                />
                {errors.parentName && <span className="field-error">{errors.parentName}</span>}
              </label>
              <label>
                Student Name
                <input
                  type="text"
                  name="studentName"
                  value={form.studentName}
                  onChange={handleChange}
                  placeholder="Alex Smith"
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                Grade Level
                <select name="grade" value={form.grade} onChange={handleChange}>
                  <option value="">Select grade</option>
                  <option>Elementary (K–5)</option>
                  <option>Middle School (6–8)</option>
                  <option>High School (9–12)</option>
                </select>
              </label>
              <label>
                Subject of Interest
                <select name="subject" value={form.subject} onChange={handleChange}>
                  <option value="">Select subject</option>
                  <option>Math</option>
                  <option>English</option>
                  <option>Robotics</option>
                  <option>Art</option>
                  <option>Debate</option>
                  <option>Not sure yet</option>
                </select>
                {errors.subject && <span className="field-error">{errors.subject}</span>}
              </label>
            </div>

            <div className="form-row">
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@email.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </label>
              <label>
                Phone (optional)
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(555) 012-3456"
                />
              </label>
            </div>

            <label>
              What are you hoping to work on?
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="e.g. My son wants to join the robotics team and needs help getting started."
              />
            </label>

            <button type="submit" className="btn btn-primary btn-block">
              Request Free Consultation
            </button>
          </form>

          <div className="contact-info">
            <div className="info-card">
              <h3>Get in touch</h3>
              <p>hello@agtutoring.com</p>
              <p>(555) 012-3456</p>
              <p>221 Maple Street, Springfield</p>
            </div>
            <div className="info-card">
              <h3>Hours</h3>
              <p>Monday – Friday: 3:00 PM – 8:00 PM</p>
              <p>Saturday: 10:00 AM – 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
            <div className="info-card">
              <h3>What happens next?</h3>
              <p>We'll call or email within one business day to learn more and recommend a tutor and plan that fits.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
