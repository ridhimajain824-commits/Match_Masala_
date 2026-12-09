import { useState } from "react";
import { Link } from "react-router-dom";
import { photoStyle } from "../utils/links.js";

// One profile card on the Explore page.
// The ♡ heart is a toggle: click it to change to ♥ (and back). Each card keeps its own state.
export default function ExploreProfileCard({ profile, visible }) {
  const [isLiked, setIsLiked] = useState(false);

  function toggleLike(event) {
    // Stop the click from doing anything else
    event.preventDefault();
    event.stopPropagation();
    setIsLiked((previous) => !previous);
  }

  return (
    <article
      className="explore-profile-card"
      style={{ display: visible ? "" : "none" }}
    >
      <div className={`explore-profile-image ${profile.imageClass}`} style={photoStyle(profile.image)}>
        <span className="profile-status">● Online</span>
        <span
          className="profile-heart"
          onClick={toggleLike}
          style={{ cursor: "pointer", color: isLiked ? "#ff4d6d" : "" }}
        >
          {isLiked ? "♥" : "♡"}
        </span>
        <span className="explore-vibe-badge">{profile.badge}</span>
      </div>

      <div className="explore-profile-content">
        <div className="explore-profile-name">
          <div>
            <h3>
              {profile.name} <span>{profile.age}</span>
            </h3>
            <p>📍 {profile.city}</p>
          </div>
          <span className="verified">✓</span>
        </div>

        <p className="explore-personality">{profile.personality}</p>

        <div className="explore-vibe-row">
          <span>💚 Green flag</span>
          <span>✨ {profile.match} Match</span>
        </div>

        <div className="tags">
          {profile.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="looking-line">
          <strong>Looking for:</strong> {profile.lookingFor}
        </div>

        <Link to={`/profile?id=${profile.id}`} className="btn btn-primary explore-profile-btn">
          Explore Profile →
        </Link>
      </div>
    </article>
  );
}
