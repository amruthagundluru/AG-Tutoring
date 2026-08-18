import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-col footer-brand">
          <div className="brand">
            <span className="brand-mark">A</span>
            AG Tutoring
          </div>
          <p>Personalized tutoring that helps students build confidence and lasting skills.</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/courses">Courses</Link>
          <Link to="/tutors">Tutors</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>hello@agtutoring.com</p>
          <p>(555) 012-3456</p>
          <p>221 Maple Street, Springfield</p>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <p>Mon–Fri: 3pm – 8pm</p>
          <p>Saturday: 10am – 4pm</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} AG Tutoring. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
