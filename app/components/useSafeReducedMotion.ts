"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const noSubscribe = () => () => {};

// The prebuilt page can't know a visitor's motion setting. This says "no" for the
// very first render, so it matches that page, then switches to the real setting.
export function useSafeReducedMotion() {
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false
  );
  return hydrated && !!reduce;
}
