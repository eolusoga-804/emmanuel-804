"use client";

import { useEffect, useState } from "react";
import { portfolioContent } from "@/content/portfolio";
import LoadingScreenView from "./LoadingScreenView";

// Keep the splash visible for the configured minimum duration.
export default function LoadingScreen() {
  // Start visible so the initial server-rendered view includes the splash.
  const [visible, setVisible] = useState(true);

  // Start the minimum-duration timer after the component mounts.
  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      portfolioContent.loadingScreen.minimumDurationMs,
    );

    // Clear the timer if the component unmounts before it finishes.
    return () => window.clearTimeout(timer);
  }, []);

  // Remove the splash after its minimum display time.
  if (!visible) return null;

  // Render the shared loader while the timer is active.
  return <LoadingScreenView />;
}
