import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import AccountLink from "../components/AccountLink.jsx";
import ExploreProfileCard from "../components/ExploreProfileCard.jsx";
import useTheme from "../hooks/useTheme.js";
import usePageSetup from "../hooks/usePageSetup.js";
import { useProfiles } from "../context/ProfilesContext.jsx";

// The filter buttons. `value` must match a word in a card's `category`.
const FILTERS = [
  { value: "all", label: "🔥 Trending" },
  { value: "green", label: "💚 Green Flags" },
  { value: "serious", label: "💘 Serious" },
  { value: "new", label: "🌱 New Here" },
  { value: "travel", label: "✈️ Travel Lovers" },
];

// EXPLORE PAGE (was explore.html)
export default function Explore() {
  usePageSetup("Explore Rishtas 🌶️ | Match Masala", "explore-page");
  const { theme, toggleTheme } = useTheme(true);
  // useContext: built-in profiles plus signed-up people
  const { exploreCards } = useProfiles();

  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // A card is shown when it matches BOTH the search text AND the active filter
  const query = searchText.toLowerCase().trim();
  const visibleIds = exploreCards
    .filter((profile) => {
      const matchesSearch = profile.searchText.includes(query);
      const matchesFilter =
        activeFilter === "all" || profile.category.split(" ").includes(activeFilter);
      return matchesSearch && matchesFilter;
    })
    .map((profile) => profile.id);

  return (
    <>
      <Navbar
        links={[
          { to: "/explore", label: "Explore", active: true },
          { to: "/quiz", label: "Vibe Check" },
          { to: "/#stories", label: "Stories" },
          { to: "/#how", label: "How It Works" },
        ]}
        mobileHeart={{ to: "/", label: "Back to home" }}
      >
        <AccountLink />
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <Link to="/#trending" className="btn btn-small">Find Jodi 💘</Link>
      </Navbar>

      <main>
        {/* HERO */}
        <section className="explore-hero">
          <div className="explore-orb explore-orb-one"></div>
          <div className="explore-orb explore-orb-two"></div>

          <span className="explore-floating explore-float-one">💚</span>
          <span className="explore-floating explore-float-two">✨</span>

          <div className="explore-hero-content">
            <Link to="/" className="back-home-link">← Back to Home</Link>

            <span className="explore-kicker">TRENDING RISHTE • EXPLORE</span>

            <h1>
              Find a vibe that <span>feels like yours.</span> 💘
            </h1>

            <p>
              Meet people who are looking for something real —
              from easy conversations to meaningful connections
              and forever plans.
            </p>

            <div className="explore-meta">
              <span>🔥 Trending now</span>
              <span>💚 Green flags</span>
              <span>✨ Fresh connections</span>
            </div>
          </div>
        </section>

        {/* SEARCH + FILTERS + CARDS */}
        <section className="section explore-profiles-section">
          <div className="explore-toolbar">
            <div>
              <span className="section-kicker">FIND YOUR PEOPLE</span>
              <h2>Today's <em>trending vibes.</em></h2>
            </div>

            <div className="explore-search">
              <span>🔎</span>
              <input
                type="search"
                id="profileSearch"
                placeholder="Search by name, city or vibe..."
                aria-label="Search profiles"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>
          </div>

          <div className="explore-filters">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={`explore-filter${activeFilter === filter.value ? " active-filter" : ""}`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="explore-profile-grid" id="exploreProfileGrid">
            {exploreCards.map((profile) => (
              <ExploreProfileCard
                key={profile.id}
                profile={profile}
                visible={visibleIds.includes(profile.id)}
              />
            ))}

            {/* Shown when no card matches the search and filter */}
            <div
              id="noResults"
              style={{
                display: visibleIds.length === 0 ? "block" : "none",
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "48px 16px",
              }}
            >
              <span style={{ fontSize: "2.5rem" }}>🔍</span>
              <h3 style={{ marginTop: "12px" }}>No vibes found</h3>
              <p style={{ color: "var(--text-muted, #777)" }}>
                Try searching with another keyword or resetting filters.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="explore-bottom-cta">
          <span className="section-kicker">YOUR VIBE IS OUT THERE</span>
          <h2>
            Maybe your next <em>“hey”</em> is here. 💘
          </h2>
          <p>
            No pressure. No awkward biodata interrogation.
            Just start with a conversation.
          </p>
          <Link to="/#trending" className="btn btn-primary">
            Explore More Rishte →
          </Link>
        </section>
      </main>
    </>
  );
}
