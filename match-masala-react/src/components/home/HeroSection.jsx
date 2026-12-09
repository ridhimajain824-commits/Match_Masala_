import { Link } from "react-router-dom";

// The big top section of the home page with the floating profile cards.
export default function HeroSection() {
  return (
    <section className="hero" id="discover">
      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>

      <span className="floating-emoji emoji-one">💚</span>
      <span className="floating-emoji emoji-two">✨</span>
      <span className="floating-emoji emoji-three">🌶️</span>
      <span className="floating-emoji emoji-four">💘</span>

      <div className="hero-content">
        <div className="eyebrow">
          <span className="live-dot"></span>
          50K+ people are finding their vibe
        </div>

        <h1>
          Your parents call it a{" "}
          <span className="highlight">rishta.</span>
          <br />
          We call it a <span className="underline-word">vibe.</span> 🌶️
        </h1>

        <p className="hero-text">
          Find someone who matches your personality, lifestyle{" "}
          <br className="desktop-only" />
          and your perfectly acceptable level of chaos.
        </p>

        <div className="hero-buttons">
          <Link to="/#trending" className="btn btn-primary">Find My Jodi 💘</Link>
          <Link to="/#vibes" className="btn btn-secondary">Explore Vibes 👀</Link>
        </div>

        <div className="hero-stats">
          <div>
            <strong>50K+</strong>
            <span>Happy Vibes</span>
          </div>
          <div className="stat-divider"></div>
          <div>
            <strong>94%</strong>
            <span>Green Flags</span>
          </div>
          <div className="stat-divider"></div>
          <div>
            <strong>10K+</strong>
            <span>Jodis Made</span>
          </div>
        </div>
      </div>

      {/* small floating profile cards */}
      <div className="profile-float card-left">
        <div className="mini-photo photo-aanya">A</div>
        <div>
          <h4>Aanya, 23 <span>✓</span></h4>
          <p>✈️ Travel • 🎧 Music</p>
          <div className="mini-match">💚 94% vibe</div>
        </div>
      </div>

      <div className="profile-float card-right">
        <div className="mini-photo photo-aarav">A</div>
        <div>
          <h4>Aarav, 25 <span>✓</span></h4>
          <p>🏔️ Adventure • ☕ Coffee</p>
          <div className="mini-match">💚 91% vibe</div>
        </div>
      </div>

      <div className="scroll-cue">
        <span>Scroll to explore</span>
        <span className="scroll-line"></span>
      </div>
    </section>
  );
}
