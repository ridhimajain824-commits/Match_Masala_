// "From hmm to shaadi" - the four steps
export default function HowSection() {
  const steps = [
    { icon: "👀", title: "Discover", text: "Browse people based on vibes, not just checkboxes." },
    { icon: "❤️", title: "Match", text: "Found someone interesting? Shoot your shot." },
    { icon: "💬", title: "Vibe Check", text: "Talk, laugh, share playlists and see where it goes." },
    { icon: "💍", title: "Meet the Family", text: "When the vibe is real, let Mom enter the chat. 🧿" },
  ];

  return (
    <section className="section how-section" id="how">
      <div className="section-heading">
        <span className="section-kicker">NO COMPLICATED FORMULAS</span>
        <h2>From “hmm” to <em>“shaadi?”</em> 💍</h2>
        <p>Four simple steps. Zero awkward biodata PDFs.</p>
      </div>

      <div className="steps">
        {steps.map((step, index) => (
          <div className="step" key={step.title}>
            <span className="step-number">0{index + 1}</span>
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
