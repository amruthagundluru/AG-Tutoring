import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses, subjects } from '../data/content';
import './Courses.css';

export default function Courses() {
  const [activeSubject, setActiveSubject] = useState('All');

  const filters = useMemo(() => ['All', ...subjects.map((s) => s.name)], []);

  const filteredCourses = useMemo(() => {
    if (activeSubject === 'All') return courses;
    return courses.filter((c) => c.subject === activeSubject);
  }, [activeSubject]);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Courses</span>
          <h1>Find the right course for your student</h1>
          <p className="page-hero-sub">
            Every course can be taken 1-on-1 or in a small group, in-person or online.
            Pricing shown is a starting point — ask us about package discounts.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-row">
            {filters.map((f) => (
              <button
                key={f}
                className={`filter-chip ${activeSubject === f ? 'active' : ''}`}
                onClick={() => setActiveSubject(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="course-grid">
            {filteredCourses.map((c) => (
              <div key={c.id} className="course-card">
                <span className="course-subject">{c.subject}</span>
                <h3>{c.title}</h3>
                <dl className="course-meta">
                  <div>
                    <dt>Level</dt>
                    <dd>{c.level}</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>{c.format}</dd>
                  </div>
                </dl>
                <div className="course-footer">
                  <span className="course-price">{c.price}</span>
                  <Link to="/contact" className="btn btn-secondary">Enroll</Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <p className="empty-state">No courses found for this subject yet.</p>
          )}
        </div>
      </section>

      <section className="section section-alt cta-strip">
        <div className="container cta-strip-inner">
          <div>
            <h2>Don't see the exact course you need?</h2>
            <p>We build custom tutoring plans for any subject or grade level.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Request a Custom Plan</Link>
        </div>
      </section>
    </div>
  );
}
