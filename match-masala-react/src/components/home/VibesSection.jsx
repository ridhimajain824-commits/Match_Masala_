import { Link } from "react-router-dom";
import vibes from "../../data/vibes.js";

// "What's your rishta vibe?" - 8 coloured cards that link to Explore
export default function VibesSection() {
  return (
    <section className="section vibes-section" id="vibes">
      <div className="section-heading">
        <span className="section-kicker">PERSONALITY &gt; CHECKLIST</span>
        <h2>What's your <em>rishta vibe?</em> 👀</h2>
        <p>Because “good family” doesn't tell us what makes you laugh at 2 AM.</p>
      </div>

      <div className="vibe-grid">
        {vibes.map((vibe) => (
          <Link key={vibe.title} to="/explore" className={`vibe-card ${vibe.colour}`}>
            <span className="vibe-icon">{vibe.icon}</span>
            <div>
              <h3>{vibe.title}</h3>
              <p>{vibe.subtitle}</p>
            </div>
            <span className="arrow">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
