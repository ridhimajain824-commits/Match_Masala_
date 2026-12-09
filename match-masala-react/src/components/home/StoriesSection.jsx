import { useState } from "react";
import StoryCard from "../StoryCard.jsx";
import stories from "../../data/stories.js";

// "They stayed for the vibe" - story cards. The last two are hidden until "Show more" is clicked.
export default function StoriesSection({ onOpenStory }) {
  const [showAllStories, setShowAllStories] = useState(false);

  return (
    <section className="section stories-section" id="stories">
      <div className="section-heading split-heading">
        <div>
          <span className="section-kicker">THEY CAME FOR THE RISHTA</span>
          <h2>They stayed for the <em>vibe.</em> ❤️</h2>
        </div>

        <button
          id="toggleStoriesBtn"
          className="btn btn-secondary btn-small story-toggle-btn"
          type="button"
          aria-expanded={showAllStories ? "true" : "false"}
          onClick={() => setShowAllStories((previous) => !previous)}
        >
          {showAllStories ? "Show less stories ▴" : "Show more stories ▾"}
        </button>
      </div>

      <div className="story-grid story-grid-four">
        {stories.map((story) => (
          <StoryCard
            key={story.id}
            story={story}
            onOpen={onOpenStory}
            hidden={story.extra && !showAllStories}
          />
        ))}
      </div>
    </section>
  );
}
