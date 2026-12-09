import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Links such as /#vibes or /#trending need the page to scroll to that section.
// Normal <a href="#..."> links do this in plain HTML, but React Router changes the page
// without a full reload, so we do the scrolling ourselves.
// Also: when the user moves to a different page, start at the top (as a normal page load would).

// Some old links point to an id that doesn't exist. This maps them to a real section.
// "all-profiles" was used after login, and the profile cards are in the "trending" section.
const HASH_ALIASES = {
  "all-profiles": "trending",
};

export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const requestedId = hash.slice(1); // "#vibes" -> "vibes"
    const targetId = HASH_ALIASES[requestedId] || requestedId;
    const targetElement = document.getElementById(targetId);

    // If the section doesn't exist on this page, do nothing (same as the original)
    if (targetElement) {
      targetElement.scrollIntoView(); // respects the CSS scroll-behavior already in style1.css
    }
  }, [pathname, hash]);

  return null;
}
