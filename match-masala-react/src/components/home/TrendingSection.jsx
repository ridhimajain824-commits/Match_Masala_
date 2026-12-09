import { Link } from "react-router-dom";
import TrendingProfileCard from "../TrendingProfileCard.jsx";
import { useProfiles } from "../../context/ProfilesContext.jsx";

// "Trending Rishtas" - the 5 profile cards on the home page.
// The "Login -> all-profiles" redirect lands here (see ScrollToHash).
export default function TrendingSection() {
  // useContext: built-in cards plus every profile created at signup
  const { trendingCards } = useProfiles();

  return (
    <section className="section trending-section" id="trending">
      <div className="section-heading split-heading">
        <div>
          <span className="section-kicker">THE INTERNET HAS SPOKEN</span>
          <h2>🔥 Trending <em>Rishtas</em></h2>
        </div>

        <Link to="/explore" className="text-link">
          Explore all rishtas →
        </Link>
      </div>

      <div className="profile-grid">
        {/* Array.map: one card per item in the list (images come from each item's photo) */}
        {trendingCards.map((profile) => (
          <TrendingProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </section>
  );
}
