/**
 * Tracks whether the studio intro has finished for the current browser session.
 */
export type AtmosphereState = {
  introDone: boolean;
};

const INTRO_KEY = "atmosphere:intro-seen";
const serverState: AtmosphereState = { introDone: false };

function readInitialState(): AtmosphereState {
  try {
    return { introDone: sessionStorage.getItem(INTRO_KEY) === "1" };
  } catch {
    return serverState;
  }
}

let state: AtmosphereState =
  typeof window === "undefined" ? serverState : readInitialState();

const listeners = new Set<() => void>();

export const atmosphereStore = {
  getSnapshot: () => state,
  getServerSnapshot: () => serverState,

  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  setIntroDone(introDone: boolean) {
    state = { introDone };

    try {
      if (introDone) sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // The intro still completes when browser storage is unavailable.
    }

    listeners.forEach((listener) => listener());
  },
};
