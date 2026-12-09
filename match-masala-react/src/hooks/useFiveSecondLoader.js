import { useEffect, useState } from "react";

// PROMISE-BASED 5 SECOND LOADER (same idea as the original theme.js / site.js).
//
//   new Promise(resolve => setTimeout(resolve, 5000))  -> then(...) -> mark as done
//
// Returns `false` while loading and `true` when the 5 seconds are over.
// The timer is cleared if the component unmounts early, so no state update
// happens on an unmounted component.
export default function useFiveSecondLoader(delayMs = 5000) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let timerId;

    const waitForLoader = new Promise((resolve) => {
      timerId = window.setTimeout(() => {
        resolve("Loader animation complete. Match Masala is ready! 💖");
      }, delayMs);
    });

    waitForLoader.then((message) => {
      console.log(message);
      setIsDone(true);
    });

    // Cleanup: stop the timer if the page is left before 5 seconds
    return () => window.clearTimeout(timerId);
  }, [delayMs]);

  return isDone;
}
