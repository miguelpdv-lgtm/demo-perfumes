import { useSyncExternalStore } from "react";

/**
 * Minimal external store (no dependency) coordinating the intro sequence.
 *
 * The preloader flips `ready` once its curtain lifts; the smooth-scroll engine
 * stays locked until then, and the hero holds its reveal so the whole opening
 * is choreographed rather than racing the asset load.
 */
let ready = false;
const listeners = new Set<() => void>();

export const appStore = {
  get ready() {
    return ready;
  },
  setReady(value: boolean) {
    if (ready === value) return;
    ready = value;
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useReady() {
  return useSyncExternalStore(
    appStore.subscribe,
    () => ready,
    () => false
  );
}
