import { useEffect } from "react";
import stories from "../data/stories.js";

// The full story pop-up. All 4 stories are rendered, and only the one with `activeId`
// gets the "active" class (same as the original). Closes with the × button, a click on the
// dark background, or the Escape key.
export default function StoryModal({ activeId, onClose }) {
  const isOpen = activeId !== null;

  // While the modal is open: stop the page behind it from scrolling, and listen for Escape
  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`story-modal${isOpen ? " is-open" : ""}`}
      id="storyModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalStoryTitle"
      aria-hidden={isOpen ? "false" : "true"}
    >
      <div className="story-modal-backdrop" onClick={onClose}></div>

      <div className="story-modal-box">
        <button className="story-modal-close" type="button" aria-label="Close story" onClick={onClose}>
          ×
        </button>

        <div className="story-modal-scroll">
          {stories.map((story, index) => (
            <article
              key={story.id}
              className={`story-detail${activeId === story.id ? " active" : ""}`}
            >
              <span className="story-detail-tag">{story.tag}</span>
              <h2 id={index === 0 ? "modalStoryTitle" : `modalStoryTitle${index + 1}`}>{story.title}</h2>
              <div className="story-detail-meta">
                <strong>{story.detailMetaName}</strong>
                <span>{story.detailMetaText}</span>
              </div>

              {story.sections.map((section) => (
                <div className="story-detail-section" key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.flags ? (
                    <div className="green-flag-list">
                      {section.flags.map((flag) => (
                        <span key={flag}>{flag}</span>
                      ))}
                    </div>
                  ) : (
                    section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))
                  )}
                </div>
              ))}

              <blockquote>“{story.quote}”</blockquote>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
