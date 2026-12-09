import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import AccountLink from "../components/AccountLink.jsx";
import MatchLoader from "../components/MatchLoader.jsx";
import useTheme from "../hooks/useTheme.js";
import usePageSetup from "../hooks/usePageSetup.js";
import { useProfiles } from "../context/ProfilesContext.jsx";
import { photoStyle } from "../utils/links.js";

// PROFILE DETAIL PAGE (was profile.html)
// Reads ?id=aanya from the URL and shows that person's details.
export default function Profile() {
  // useSearchParams reads the ?id=... part of the URL
  const [searchParams] = useSearchParams();
  const profileId = searchParams.get("id") || "aanya";
  // Unknown ids fall back to Aanya (same as the original)
  // useContext: finds built-in people and people who signed up
  const { findProfile, accountsLoaded } = useProfiles();
  const profile = findProfile(profileId) || (accountsLoaded ? findProfile("aanya") : null);

  usePageSetup(profile ? `${profile.name} | Match Masala 🌶️` : "Profile | Match Masala 🌶️", "profile-detail-page");
  const { theme, toggleTheme } = useTheme(true);

  // Still loading the list from the server (a signed-up person may appear shortly)
  if (!profile) {
    return (
      <>
        <Navbar links={[{ to: "/", label: "Home" }]}>
          <AccountLink />
        </Navbar>
        <main>
          <section className="section" style={{ textAlign: "center", padding: "80px 16px" }}>
            <p>Loading profile… 💘</p>
          </section>
        </main>
      </>
    );
  }

  // "Start a Conversation" is not built yet
  function handleStartConversation() {
    window.alert(
      "Coming soon 💚\n\nThe conversation feature will be available in the next version of Match Masala."
    );
  }

  return (
    <>
      <MatchLoader />

      <Navbar
        links={[
          { to: "/#vibes", label: "Vibes" },
          { to: "/explore", label: "Explore" },
          { to: "/quiz", label: "Vibe Check" },
          { to: "/#stories", label: "Stories" },
          { to: "/#how", label: "How It Works" },
        ]}
      >
        <AccountLink />
        <ThemeToggle theme={theme} onToggle={toggleTheme} className="dark-toggle" />
        <Link to="/explore" className="btn btn-small">Explore 💘</Link>
      </Navbar>

      <main>
        {/* PROFILE HEADER */}
        <section className="profile-detail-hero">
          <div className="section">
            <Link to="/explore" className="back-home-link">← Back to Explore</Link>

            <div className="profile-detail-header" id="profileHeader">
              <div className="profile-detail-image" style={photoStyle(profile.image)}>
                <span className="profile-status">● Online</span>
                <span className="profile-heart">♡</span>
              </div>

              <div className="profile-detail-info">
                <div className="profile-detail-top">
                  <span className="profile-vibe-badge">{profile.vibeBadge}</span>
                  <span className="profile-match-pill">💚 {profile.match} Match</span>
                </div>

                <h1>
                  {profile.name} <span>{profile.age}</span> <span className="verified">✓</span>
                </h1>

                <p className="profile-detail-location">
                  📍 {profile.city} • {profile.profession}
                </p>

                <p className="profile-detail-statement">“{profile.personality}”</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROFILE CONTENT */}
        <section className="section profile-detail-content">
          <div className="profile-detail-layout">
            {/* MAIN COLUMN */}
            <div className="profile-detail-main">
              {/* ABOUT */}
              <section className="detail-panel">
                <span className="section-kicker">GET TO KNOW THEM</span>
                <h2>About <em>Me</em></h2>
                <p id="aboutText">{profile.about}</p>
              </section>

              {/* VIBE */}
              <section className="detail-panel">
                <span className="section-kicker">PERSONALITY &gt; CHECKLIST</span>
                <h2>Their <em>Vibe</em> ✨</h2>
                <div className="detail-tags" id="vibeTags">
                  {profile.vibes.map((vibe) => (
                    <span key={vibe}>{vibe}</span>
                  ))}
                </div>
              </section>

              {/* LOOKING FOR */}
              <section className="detail-panel">
                <span className="section-kicker">NO MIXED SIGNALS</span>
                <h2>What They're <em>Looking For</em></h2>

                <div className="looking-for-box">
                  <span className="looking-for-icon">💘</span>
                  <div>
                    <strong>Looking for</strong>
                    <p id="lookingText">{profile.lookingFor}</p>
                  </div>
                </div>

                <div className="compatibility-points">
                  <div>
                    <strong>Values</strong>
                    <span id="valuesText">{profile.values}</span>
                  </div>
                  <div>
                    <strong>Communication</strong>
                    <span id="communicationText">{profile.communication}</span>
                  </div>
                  <div>
                    <strong>Lifestyle</strong>
                    <span id="lifestyleText">{profile.lifestyle}</span>
                  </div>
                  <div>
                    <strong>Future</strong>
                    <span id="futureText">{profile.future}</span>
                  </div>
                </div>
              </section>

              {/* GREEN FLAGS (hidden for people who signed up, they have no green-flag list) */}
              {profile.greenFlags.length > 0 && (
              <section className="detail-panel green-detail-panel">
                <span className="section-kicker">CERTIFIED GOOD VIBES</span>
                <h2>Green Flags <em>💚</em></h2>
                <div className="green-flag-grid" id="greenFlags">
                  {profile.greenFlags.map((flag) => (
                    <div className="green-flag-item" key={flag}>{flag}</div>
                  ))}
                </div>
              </section>
              )}

              {/* FUN DETAILS */}
              <section className="detail-panel">
                <span className="section-kicker">THE FUN STUFF</span>
                <h2>Get To Know Them <em>👀</em></h2>
                <div className="fun-detail-grid" id="funDetails">
                  {profile.fun.map(([icon, label, value]) => (
                    <div className="fun-detail-card" key={label}>
                      <span className="fun-icon">{icon}</span>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              </section>

              {/* COMPATIBILITY BARS (only for built-in people) */}
              {profile.compatibility && (
              <section className="detail-panel">
                <span className="section-kicker">VIBE CHECK</span>
                <h2>Could This Be <em>Your Vibe?</em></h2>
                <p className="detail-intro">
                  A few playful compatibility indicators based
                  on this profile's vibe.
                </p>

                <div className="compatibility-bars" id="compatibilityBars">
                  {profile.compatibility.map(([label, percent]) => (
                    <div className="compatibility-row" key={label}>
                      <div className="compatibility-label">
                        <span>{label}</span>
                        <strong>{percent}%</strong>
                      </div>
                      <div className="compatibility-track">
                        <span style={{ width: `${percent}%` }}></span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              )}
            </div>

            {/* SIDE COLUMN */}
            <aside className="profile-detail-side">
              <div className="side-match-card">
                <span className="section-kicker">MATCH MASALA CHECK</span>
                <div className="big-match">
                  <span id="matchScore">{profile.match}</span>
                  <small>vibe match</small>
                </div>
                <p id="matchMessage">{`${profile.name}'s vibe looks promising. 👀`}</p>
              </div>

              <div className="side-note-card">
                <span>🌶️</span>
                <h3>Remember:</h3>
                <p>
                  A match percentage can start a conversation.
                  It doesn't decide the whole story.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* CTA */}
        <section className="profile-detail-cta">
          <span className="section-kicker">YOUR MOVE</span>
          <h2>
            Feels like your kind of <em>person?</em> 💘
          </h2>
          <p>
            Sometimes the best connections start with
            one simple hello.
          </p>

          <div className="profile-cta-buttons">
            <button
              type="button"
              className="btn btn-primary"
              id="conversationButton"
              onClick={handleStartConversation}
            >
              Start a Conversation 💬
            </button>

            <Link to="/explore" className="btn btn-secondary">
              ← Explore More Rishte
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
