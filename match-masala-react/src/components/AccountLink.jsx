import { Link } from "react-router-dom";
import { useProfiles } from "../context/ProfilesContext.jsx";

// The navbar's account button.
//  - Nobody logged in: the usual "Login" link.
//  - Someone logged in: their picture (or first letter) and first name, linking to their own profile page.
export default function AccountLink() {
  // useContext: the logged-in account comes from the shared profiles context
  const { currentAccount } = useProfiles();

  if (!currentAccount) {
    return <Link to="/login" className="login-link">Login</Link>;
  }

  const profile = currentAccount.profile;
  const firstName = (profile.name || "You").split(" ")[0];

  return (
    <Link to="/me" className="nav-avatar-link" title="My profile" aria-label="My profile">
      {profile.photo ? (
        <img src={profile.photo} alt={profile.name} className="nav-avatar" />
      ) : (
        <span className="nav-avatar nav-avatar-initial">{(profile.name || "?").charAt(0).toUpperCase()}</span>
      )}
      <span className="nav-avatar-name">{firstName}</span>
    </Link>
  );
}
