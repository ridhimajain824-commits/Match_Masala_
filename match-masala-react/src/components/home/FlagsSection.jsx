// "Let's talk green flags" - the green meter and the green / red flag lists
export default function FlagsSection() {
  const greenFlags = [
    "Communicates clearly",
    "Respects boundaries",
    "Family oriented",
    "Has their own goals",
    "Makes you laugh",
  ];
  const redFlags = [
    "Replies after 3 business days",
    "Says “K” to everything",
    "Steals your fries",
    "Always “5 mins away”",
    "Thinks communication is optional 💀",
  ];

  return (
    <section className="section flags-section" id="flags">
      <div className="flag-intro">
        <span className="section-kicker">NO SUGARCOATING</span>
        <h2>Let's talk <em>green flags.</em></h2>
        <p>Because chemistry is cute, but knowing the vibes matters too. 👀</p>

        <div className="green-meter">
          <div className="meter-top">
            <span>Certified Green Flag™</span>
            <strong>92%</strong>
          </div>
          <div className="meter-track"><span></span></div>
          <small>“Proceed. This one might actually be worth telling Mom about.” 🧿</small>
        </div>
      </div>

      <div className="flag-cards">
        <div className="flag-card green-card">
          <div className="flag-title">
            <span>💚</span>
            <h3>Green Flags</h3>
          </div>
          <ul>
            {greenFlags.map((item) => (
              <li key={item}><span>✓</span> {item}</li>
            ))}
          </ul>
        </div>

        <div className="flag-card red-card">
          <div className="flag-title">
            <span>🚩</span>
            <h3>Red Flags</h3>
          </div>
          <ul>
            {redFlags.map((item) => (
              <li key={item}><span>×</span> {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
