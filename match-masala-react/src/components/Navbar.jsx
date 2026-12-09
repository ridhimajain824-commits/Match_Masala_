import { Link } from "react-router-dom";

// The top navigation bar. Every page uses it, but each page shows slightly different
// links and buttons, so the page passes them in:
//   links       : [{ to, label, active? }]  -> the middle menu
//   mobileHeart : { to, label }             -> the small heart icon on mobile (optional)
//   children    : the buttons on the right (Login, theme toggle, "Find Jodi"...)
export default function Navbar({ links, mobileHeart, children }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Logo always goes to the home page */}
        <Link to="/" className="logo">
          <span className="logo-chilli">🌶️</span>
          <span>
            Match <b>Masala</b>
          </span>
        </Link>

        <nav className="nav-links">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={link.active ? "active-nav" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">{children}</div>

        {mobileHeart && (
          <Link to={mobileHeart.to} className="mobile-heart" aria-label={mobileHeart.label}>
            💘
          </Link>
        )}
      </div>
    </header>
  );
}
