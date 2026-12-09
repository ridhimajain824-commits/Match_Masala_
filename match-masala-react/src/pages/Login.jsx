import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import usePageSetup from "../hooks/usePageSetup.js";
import useTheme from "../hooks/useTheme.js";
import { useProfiles } from "../context/ProfilesContext.jsx";
import { readAccounts } from "../utils/storage.js";

// LOGIN PAGE (was login.html)
export default function Login() {
  usePageSetup("Match Masala - Login", "account-page");
  useTheme(false); // the original login page had no dark mode
  const navigate = useNavigate();

  // useContext: the login function lives in the shared profiles context
  const { login, createAccount } = useProfiles();
  const [isBusy, setIsBusy] = useState(false);

  // The message under the form: { text, isError } or null
  const [feedback, setFeedback] = useState(null);
  const redirectTimerRef = useRef(null);

  // Stop the redirect timer if the user leaves the page early
  useEffect(() => {
    return () => window.clearTimeout(redirectTimerRef.current);
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    // Read the typed values (uncontrolled form: we read them when the user submits)
    const formData = new FormData(form);
    const email = (formData.get("email") || "").trim().toLowerCase();
    const password = formData.get("password") || "";

    setIsBusy(true);
    let result = await login(email, password);

    // Accounts created by the OLD local-only version live only in this browser.
    // If the server does not know this email, move that account to the server and log in.
    if (!result.ok && result.status === 401) {
      const oldAccount = readAccounts().find((item) => item.email === email && item.password === password);
      if (oldAccount && oldAccount.profile) {
        result = await createAccount({ ...oldAccount.profile, email, password });
      }
    }

    setIsBusy(false);
    if (!result.ok) {
      setFeedback({ text: result.error, isError: true });
      return;
    }

    setFeedback({ text: "Welcome back! Finding your matches… 💘", isError: false });

    // Short pause so the user can read the message, then go to the matches
    redirectTimerRef.current = window.setTimeout(() => {
      navigate("/#all-profiles");
    }, 700);
  }

  return (
    <div className="account-card">
      <Link to="/" className="account-logo">
        Match <span>Masala</span> 💘
      </Link>{" "}
      <p className="section-kicker">WELCOME BACK</p>
      <h1>
        Ready to find your <em>jodi?</em>
      </h1>
      <p className="account-subtitle">
        Login to explore profiles or create your own profile and start matching.
      </p>

      <form id="loginForm" className="account-form" onSubmit={handleLogin}>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>

        <label>
          Password
          <input type="password" name="password" placeholder="Enter password" required />
        </label>

        <button type="submit" className="btn btn-primary" disabled={isBusy}>
          {isBusy ? "Logging in..." : "Login & Find My Match 💘"}
        </button>

        {feedback && (
          <p
            className="form-feedback"
            role="status"
            style={{
              margin: "12px 0",
              fontWeight: 600,
              textAlign: "center",
              color: feedback.isError ? "#c62828" : "#218838",
            }}
          >
            {feedback.text}
          </p>
        )}
      </form>

      <div className="account-divider"><span>OR</span></div>

      <Link to="/create-profile" className="outline-account-btn">
        Create my profile ✨
      </Link>

      <p className="account-note">
        Your Match Masala account is saved in this browser for this demo.
      </p>
    </div>
  );
}
