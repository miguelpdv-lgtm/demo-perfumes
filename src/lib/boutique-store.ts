import { useSyncExternalStore } from "react";

/**
 * Boutique selection state — which fragrance the visitor is previewing.
 *
 * Kept in a tiny external store (no provider nesting) so any card, the
 * discovery panel, or the nav can open the preview, and the modal can read it,
 * without prop-drilling or re-rendering the whole tree.
 */
type BoutiqueState = {
  activeId: string | null;
  isOpen: boolean;
};

let state: BoutiqueState = { activeId: null, isOpen: false };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export const boutique = {
  get snapshot() {
    return state;
  },
  open(id: string) {
    state = { activeId: id, isOpen: true };
    emit();
  },
  close() {
    state = { ...state, isOpen: false };
    emit();
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

const serverSnapshot: BoutiqueState = { activeId: null, isOpen: false };

export function useBoutique() {
  return useSyncExternalStore(
    boutique.subscribe,
    () => state,
    () => serverSnapshot
  );
}
