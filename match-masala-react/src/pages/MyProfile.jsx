import { Link } from "react-router-dom";
import MatchLoader from "../components/MatchLoader.jsx";
import usePageSetup from "../hooks/usePageSetup.js";
import useTheme from "../hooks/useTheme.js";
import { useProfiles } from "../context/ProfilesContext.jsx";

// MY PROFILE PAGE (was my-profile.html)
// Shows the profile that was saved at signup or login.
export default function MyProfile() {
  usePageSetup("Your Profile - Match Masala", "account-page");
  useTheme(false); // the original page had no dark mode

  // useContext: the profile of the person who is logged in (set during signup or login)
  const { currentAccount } = useProfiles();
  const profile = currentAccount ? currentAccount.profile : null;

  // Same list of fields and labels as the original site.
  // Fields that are empty are left out.
  const savedDetails = profile
    ? [
        ["Name", profile.name],
        ["Age", profile.age],
        ["City", profile.city],
        ["Education", profile.education],
        ["Looking for", profile.looking_for],
        ["Your vibe", profile.vibe],
        ["Chai or Coffee", profile.drink],
        ["Mountains or Beaches", profile.place],
        ["About you", profile.bio],
      ].filter(([, value]) => value)
    : [];

  return (
    <>
      <MatchLoader />

      <div className="profile-success-card">
        <div className="success-icon">💘</div>
        <p className="section-kicker">PROFILE CREATED</p>

        <h1>
          {/* Personal greeting when a profile exists, otherwise the default heading */}
          {profile ? (
            `Your Match Masala profile, ${profile.name || "friend"} 💖`
          ) : (
            <>Your profile is <em>ready!</em></>
          )}
        </h1>

        <p className="account-subtitle">
          Nice. Your Match Masala profile has been submitted. Now let's find people
          who match your vibe.
        </p>

        <div className="success-box">
          <strong>What's next?</strong>
          <p>Explore the profiles below and find your potential jodi.</p>
        </div>

        <Link to="/#all-profiles" className="btn btn-primary">
          Find My Match 💘
        </Link>

        <Link to="/me" className="btn btn-secondary">
          View &amp; edit my profile
        </Link>

        <Link to="/" className="back-link">← Back to home</Link>
      </div>

      {/* The saved details panel (only when a profile exists) */}
      {profile && (
        <div
          id="savedProfileDetails"
          className="account-card"
          style={{ margin: "20px auto", maxWidth: "600px", textAlign: "left" }}
        >
          <h2>Your saved details</h2>
          {profile.photo && (
            <img src={profile.photo} alt={`${profile.name}`} style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", display: "block", margin: "0 auto 12px" }} />
          )}
          {savedDetails.map(([label, value]) => (
            <p key={label}>
              <strong>{label}:</strong> {String(value)}
            </p>
          ))}
        </div>
      )}
    </>
  );
}
