import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import AccountLink from "../components/AccountLink.jsx";
import Footer from "../components/Footer.jsx";
import RingLoader from "../components/RingLoader.jsx";
import AuthGateModal from "../components/AuthGateModal.jsx";
import StoryModal from "../components/StoryModal.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import VibesSection from "../components/home/VibesSection.jsx";
import TrendingSection from "../components/home/TrendingSection.jsx";
import FlagsSection from "../components/home/FlagsSection.jsx";
import HowSection from "../components/home/HowSection.jsx";
import StoriesSection from "../components/home/StoriesSection.jsx";
import FinalCta from "../components/home/FinalCta.jsx";
import useFiveSecondLoader from "../hooks/useFiveSecondLoader.js";
import useTheme from "../hooks/useTheme.js";
import usePageSetup from "../hooks/usePageSetup.js";
import { GUEST_DISMISSED_KEY } from "../utils/storage.js";

// HOME PAGE  (was index.html)
export default function Home() {
  usePageSetup("Match Masala");

  // Promise-based loader: true once the 5 seconds are over
  const isLoaderDone = useFiveSecondLoader();

  // Dark / light mode (saved in localStorage under "theme")
  const { theme, toggleTheme } = useTheme(true);

  // Welcome pop-up: shown 5.2 seconds after load, once per browser session
  const [isGateOpen, setIsGateOpen] = useState(false);

  // Which success story is open in the modal (null = none)
  const [activeStoryId, setActiveStoryId] = useState(null);
  const closeStory = useCallback(() => setActiveStoryId(null), []);

  useEffect(() => {
    if (sessionStorage.getItem(GUEST_DISMISSED_KEY)) return undefined;

    // Wait for the ring loader to finish (5 seconds), then show the pop-up
    const timerId = window.setTimeout(() => setIsGateOpen(true), 5200);
    return () => window.clearTimeout(timerId);
  }, []);

  function continueAsGuest() {
    sessionStorage.setItem(GUEST_DISMISSED_KEY, "true");
    setIsGateOpen(false);
  }

  return (
    <>
      <RingLoader done={isLoaderDone} />

      <Navbar
        links={[
          { to: "/#vibes", label: "Vibes" },
          { to: "/explore", label: "Explore" },
          { to: "/quiz", label: "Vibe Check" },
          { to: "/#stories", label: "Stories" },
          { to: "/#how", label: "How It Works" },
        ]}
        mobileHeart={{ to: "/#discover" }}
      >
        <AccountLink />
        <ThemeToggle theme={theme} onToggle={toggleTheme} className="theme-toggle" />
        <Link to="/#trending" className="btn btn-small">
          Find Jodi <span>💘</span>
        </Link>
      </Navbar>

      <AuthGateModal open={isGateOpen} onContinueAsGuest={continueAsGuest} />

      <main>
        <HeroSection />
        <VibesSection />
        <TrendingSection />
        <FlagsSection />
        <HowSection />
        <StoriesSection onOpenStory={setActiveStoryId} />
        <StoryModal activeId={activeStoryId} onClose={closeStory} />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
