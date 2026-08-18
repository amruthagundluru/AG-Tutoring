import { Link } from 'react-router-dom';
import { tutors } from '../data/content';
import './Tutors.css';

export default function Tutors() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Tutors</span>
          <h1>Meet the educators behind AG Tutoring</h1>
          <p className="page-hero-sub">
            Every tutor is subject-matter certified, background checked, and trained
            in how to make learning click — not just deliver answers.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container tutor-grid">
          {tutors.map((t) => (
            <div key={t.id} className="tutor-card">
              <div className="tutor-avatar">{t.initials}</div>
              <h3>{t.name}</h3>
              <p className="tutor-subject">{t.subject}</p>
              <p className="tutor-bio">{t.bio}</p>
              <div className="tutor-tags">
                {t.tags.map((tag) => (
                  <span key={tag} className="tutor-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt cta-strip">
        <div className="container cta-strip-inner">
          <div>
            <h2>Want to be matched with a tutor?</h2>
            <p>Tell us your student's subject and goals — we'll recommend the best fit.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Get Matched</Link>
        </div>
      </section>
    </div>
  );
}
