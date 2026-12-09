import { preventDefault } from "../../utils/links.js";

// The last "Ready to find your Jodi?" block before the footer
export default function FinalCta() {
  return (
    <section className="final-cta">
      <div className="cta-chilli">🌶️</div>
      <span className="section-kicker">YOUR TURN</span>
      <h2>Ready to find your <em>Jodi?</em></h2>
      <p>Your parents might call it a rishta. Your friends will call it a plot twist.</p>
      {/* Placeholder button in the original design, so it does nothing */}
      <a href="#" className="btn btn-light" onClick={preventDefault}>Let's Match 💘</a>
      <div className="cta-pills">
        <span>💚 Green Flags</span>
        <span>👀 Real Vibes</span>
        <span>🧿 Family Approved</span>
      </div>
    </section>
  );
}
