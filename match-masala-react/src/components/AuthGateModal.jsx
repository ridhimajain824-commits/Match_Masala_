import { Link } from "react-router-dom";

// The "Welcome to Match Masala" pop-up on the home page.
// It is hidden with display:none until the parent sets `open` to true.
export default function AuthGateModal({ open, onContinueAsGuest }) {
  return (
    <div
      id="authGateModal"
      className="auth-gate-modal"
      role="dialog"
      aria-modal="true"
      style={{ display: open ? "flex" : "none" }}
    >
      <div className="auth-gate-backdrop"></div>
      <div className="auth-gate-card">
        <span className="auth-gate-chilli">🌶️</span>
        <h2>
          Welcome to <em>Match Masala</em>
        </h2>
        <p>Find someone who matches your vibe, values, and chaos.</p>

        <div className="auth-gate-actions">
          <Link to="/login" className="btn btn-primary">Login to Account</Link>
          {/* The original linked to login.html?tab=signup; the login page ignores the tab,
              so this behaves exactly as before. */}
          <Link to="/login?tab=signup" className="btn btn-secondary">Create New Account</Link>
          <button type="button" id="guestContinueBtn" className="guest-text-btn" onClick={onContinueAsGuest}>
            Just browsing? Continue as Guest →
          </button>
        </div>
      </div>
    </div>
  );
}
