import { Link } from "react-router-dom";
import { photoStyle } from "../utils/links.js";
import { useProfiles } from "../context/ProfilesContext.jsx";

// One profile card in the "Trending Rishtas" grid on the home page.
// The whole card is a link to that person's profile page.
export default function TrendingProfileCard({ profile }) {
  // useContext: the wishlist and the function that adds / removes a profile
  const { wishlist, toggleWishlist } = useProfiles();
  const isWishlisted = wishlist.includes(profile.id);

  // The heart sits inside the card's link, so stop the click from opening the profile
  function handleHeartClick(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleWishlist(profile.id);
  }

  function handleHeartKey(event) {
    if (event.key === "Enter" || event.key === " ") handleHeartClick(event);
  }

  return (
    <article className={`profile-card${profile.isAi ? " ai-profile-card" : ""} explore-card`}>
      <Link to={`/profile?id=${profile.id}`} className="profile-card-link">
        <div className={`profile-image ${profile.imageClass}`} style={photoStyle(profile.image)}>
          <span className="profile-status">● Online</span>
          <span
            className="profile-heart"
            role="button"
            tabIndex={0}
            aria-label={isWishlisted ? `Remove ${profile.name} from wishlist` : `Add ${profile.name} to wishlist`}
            aria-pressed={isWishlisted}
            onClick={handleHeartClick}
            onKeyDown={handleHeartKey}
            style={isWishlisted ? { color: "#ff4d6d" } : undefined}
          >
            {isWishlisted ? "♥" : "♡"}
          </span>
          <span className="profile-number">{profile.number}</span>
        </div>
        <div className="profile-info">
          <div className="name-row">
            <h3>
              {profile.name} <span>{profile.age}</span>
            </h3>
            <span className="verified">✓</span>
          </div>
          <p className="location">{profile.location}</p>
          <p className="bio">{profile.bio}</p>
          <div className="tags">
            {profile.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="card-bottom">
            <span className="match-score">💚 {profile.match} Match</span>
            <span className="explore-card-link">Explore →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
