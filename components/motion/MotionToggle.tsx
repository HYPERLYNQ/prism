"use client";

import { useSyncExternalStore } from "react";
import { isMotionPaused, setMotionPaused, subscribeMotionPaused } from "@/lib/motionPreference";

/**
 * The button that pauses and resumes the site's 3-D motion.
 *
 *   • `chip`  — a pressed/unpressed "pause" chip, for the home Look picker,
 *     where it sits beside the other scene toggles.
 *   • `label` — a text button that reads "Pause motion" or "Play motion", for
 *     the project banner.
 */

type MotionToggleProps = {
  className?: string;
  variant: "chip" | "label";
};

export default function MotionToggle({ className, variant }: MotionToggleProps) {
  // Server render and hydration assume "playing"; a stored pause applies right after.
  const paused = useSyncExternalStore(subscribeMotionPaused, isMotionPaused, () => false);
  const toggle = () => setMotionPaused(!paused);

  if (variant === "chip") {
    return (
      <button type="button" className={className} aria-pressed={paused} onClick={toggle}>
        pause
      </button>
    );
  }
  return (
    <button type="button" className={className} onClick={toggle}>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
