"use client";

import { useSyncExternalStore } from "react";
import { cookieConsent } from "@/content/site";

const STORAGE_KEY = "wf_cookie_consent";
const CONSENT_EVENT = "wf-cookie-consent-change";

type ConsentState = "pending" | "accepted" | "declined" | "ssr";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): ConsentState {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return "pending";
  } catch {
    return "pending";
  }
}

function getServerSnapshot(): ConsentState {
  return "ssr";
}

/**
 * First-visit cookie and email-collection consent banner.
 * Persists user choice in localStorage (and sets/clears a first-party consent cookie).
 */
export function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (consent !== "pending") return null;

  const choose = (choice: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      if (choice === "accepted") {
        document.cookie = "wf_consent=accepted; path=/; max-age=15552000; SameSite=Lax";
      } else {
        document.cookie = "wf_consent=; path=/; max-age=0; SameSite=Lax";
      }
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="on-dark fixed inset-x-4 bottom-4 z-50 rounded-md border border-line bg-obsidian p-4 text-off-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[380px]"
    >
      <span className="mono block text-muted">{cookieConsent.label}</span>
      <p className="mt-2 text-sm leading-relaxed text-off-white/90">{cookieConsent.body}</p>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-10 flex-1 cursor-pointer rounded-xs bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          {cookieConsent.accept}
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="min-h-10 flex-1 cursor-pointer rounded-xs border border-line bg-transparent px-4 text-sm font-medium text-off-white transition-colors hover:border-off-white"
        >
          {cookieConsent.decline}
        </button>
      </div>
    </aside>
  );
}
