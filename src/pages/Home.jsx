import { Link } from 'react-router-dom';
import { subjects, stats, testimonials } from '../data/content';
import './Home.css';

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Grades 4–12 · In-person & Online</span>
            <h1>Tutoring that builds real confidence, not just better grades.</h1>
            <p className="hero-sub">
              AG Tutoring pairs students with expert tutors for personalized 1-on-1 and
              small-group sessions in math, English, robotics, art, and debate.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">Book a Free Session</Link>
              <Link to="/courses" className="btn btn-secondary">Browse Courses</Link>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-row">
              <span className="hero-card-icon">📐</span>
              <div>
                <strong>Math Session</strong>
                <p>Today, 4:00 PM · with Dr. Nair</p>
              </div>
            </div>
            <div className="hero-card-row">
              <span className="hero-card-icon">🤖</span>
              <div>
                <strong>Robotics Team Prep</strong>
                <p>Saturday, 10:00 AM · Group of 6</p>
              </div>
            </div>
            <div className="hero-card-row">
              <span className="hero-card-icon">🎤</span>
              <div>
                <strong>Debate Coaching</strong>
                <p>Wed, 5:30 PM · with Marcus Bell</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats section">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.id} className="stat">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Subjects</span>
            <h2>Every subject your student needs, under one roof</h2>
            <p>From foundational skills to AP-level mastery, our tutors meet students where they are.</p>
          </div>
          <div className="subject-grid">
            {subjects.map((s) => (
              <div key={s.id} className="subject-card">
                <span className="subject-icon">{s.icon}</span>
                <h3>{s.name}</h3>
                <p className="subject-levels">{s.levels}</p>
                <p className="subject-blurb">{s.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container why-grid">
          <div className="why-copy">
            <span className="eyebrow">Why AG Tutoring</span>
            <h2>A learning plan built around your student, not a script</h2>
            <ul className="why-list">
              <li>
                <strong>Personalized matching</strong>
                <p>We pair every student with a tutor suited to their subject, pace, and personality.</p>
              </li>
              <li>
                <strong>Progress you can see</strong>
                <p>Regular progress notes and check-ins keep parents in the loop between sessions.</p>
              </li>
              <li>
                <strong>Flexible formats</strong>
                <p>1-on-1, small group, in-person, or online — learning that fits your family's schedule.</p>
              </li>
              <li>
                <strong>Vetted, expert tutors</strong>
                <p>Every tutor is subject-matter certified and background checked.</p>
              </li>
            </ul>
          </div>
          <div className="why-panel">
            <h3>Not sure where to start?</h3>
            <p>Book a free 20-minute consultation and we'll recommend the right tutor and plan.</p>
            <Link to="/contact" className="btn btn-primary btn-block">Schedule Free Consultation</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Testimonials</span>
            <h2>Families see the difference</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="testimonial-card">
                <p>"{t.quote}"</p>
                <footer>— {t.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="container cta-inner">
          <h2>Ready to help your student thrive?</h2>
          <p>Get matched with the right tutor this week.</p>
          <Link to="/contact" className="btn btn-primary">Book a Free Session</Link>
        </div>
      </section>
    </div>
  );
}
