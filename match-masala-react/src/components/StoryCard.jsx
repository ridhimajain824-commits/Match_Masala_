import { photoStyle } from "../utils/links.js";

// One success-story card on the home page. It is a button, so it can be used with the keyboard.
// Clicking it asks the parent to open the story modal.
export default function StoryCard({ story, onOpen, hidden }) {
  return (
    <button
      className={`story-card story-card-button${story.extra ? " extra-story" : ""}${hidden ? " is-hidden" : ""}`}
      type="button"
      onClick={() => onOpen(story.id)}
      aria-label={story.ariaLabel}
    >
      <div className={`story-photo story-photo-${Number(story.number)}`} style={photoStyle(story.image)}>
        <small>{story.number}</small>
      </div>
      <div className="story-content">
        <span className="story-tag">{story.tag}</span>
        <h3>{story.title}</h3>
        <p>{story.cardMeta}</p>
        <div className="story-card-footer">
          <span>{story.cardFooterLeft}</span>
          <span>Read →</span>
        </div>
      </div>
    </button>
  );
}
