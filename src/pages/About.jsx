import { Link } from 'react-router-dom';
import './About.css';

const values = [
  {
    title: 'Student-first',
    desc: 'Every plan starts with the student\'s goals, learning style, and pace — never a one-size-fits-all curriculum.',
  },
  {
    title: 'Real relationships',
    desc: 'We keep tutor-student pairings consistent so trust and momentum build session after session.',
  },
  {
    title: 'Transparent progress',
    desc: 'Parents get regular updates, not surprises — you always know how your student is doing.',
  },
  {
    title: 'High standards',
    desc: 'Every tutor is interviewed, subject-tested, and trained before working with a single student.',
  },
];

export default function About() {
  return (
    <div className="about">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Founded by educators who believe tutoring should build confidence, not just grades</h1>
          <p className="page-hero-sub">
            AG Tutoring was started in 2016 by a small group of teachers
            who saw too many capable students falling behind simply because they didn't
            have the right support. Today we've grown to a team of 40+ tutors serving
            over a thousand students a year — but the mission hasn't changed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <div className="story-panel">
            <h2>Our story</h2>
            <p>
              AG Tutoring began as after-school help sessions run out of a single classroom.
              Parents kept asking for more — more subjects, more tutors, more availability —
              and we realized the demand for genuinely personalized tutoring was much bigger
              than one classroom could handle.
            </p>
            <p>
              We built AG Tutoring around a simple idea: pair every student with a tutor who
              understands not just the subject, but how that particular student learns best.
              That philosophy still guides every match we make today.
            </p>
          </div>
          <div className="story-panel">
            <h2>Our mission</h2>
            <p>
              To help every student we work with become a more confident, capable, and
              independent learner — in the classroom and beyond it.
            </p>
            <p>
              We measure success not just in grade improvements, but in students who
              stop dreading homework, start raising their hands in class, and believe
              they can tackle hard problems on their own.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What We Value</span>
            <h2>The principles behind every session</h2>
          </div>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="container cta-inner">
          <h2>Come see the AG Tutoring difference</h2>
          <p>Book a free consultation and meet your student's tutor.</p>
          <Link to="/contact" className="btn btn-primary">Book a Free Session</Link>
        </div>
      </section>
    </div>
  );
}
