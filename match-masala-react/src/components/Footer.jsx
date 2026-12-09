import { Link } from "react-router-dom";
import { preventDefault } from "../utils/links.js";

// Footer used on the home page only (same as the original index.html)
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="logo footer-logo">
            <span className="logo-chilli">🌶️</span>
            <span>
              Match <b>Masala</b>
            </span>
          </Link>
          <p>Rishta bhi. Romance bhi. Vibe bhi.</p>
          <div className="socials">
            {/* Social icons are placeholders in the original, so they do nothing */}
            <a href="#" aria-label="Instagram" onClick={preventDefault}>◎</a>
            <a href="#" aria-label="Facebook" onClick={preventDefault}>f</a>
            <a href="#" aria-label="X" onClick={preventDefault}>𝕏</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/#trending">Profiles</Link>
          <Link to="/#vibes">Vibes</Link>
          <Link to="/quiz">Vibe Check</Link>
          <Link to="/#stories">Success Stories</Link>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <a href="#" onClick={preventDefault}>About Us</a>
          <a href="#" onClick={preventDefault}>Safety</a>
          <a href="#" onClick={preventDefault}>Careers</a>
          <a href="#" onClick={preventDefault}>Contact</a>
        </div>

        <div className="footer-column">
          <h4>Need Help?</h4>
          <a href="#" onClick={preventDefault}>Help Center</a>
          <a href="#" onClick={preventDefault}>Privacy</a>
          <a href="#" onClick={preventDefault}>Terms</a>
          <a href="#" onClick={preventDefault}>Report a Profile</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Match Masala. Made with ❤️ & 🌶️</span>
        <span>For people who believe love should have a little masala.</span>
      </div>
    </footer>
  );
}
