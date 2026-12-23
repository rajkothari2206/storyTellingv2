/* ─────────────────────────────────────────────────────────────
   Lalli Fafa — Analytics helpers
   Usage:  import { trackEvent } from "@/lib/analytics";
           trackEvent("sign_up", { method: "email" });
───────────────────────────────────────────────────────────── */

type GtagEventParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(eventName: string, params?: GtagEventParams, attempt = 0) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") {
    // gtag loads afterInteractive — retry briefly instead of dropping the event.
    if (attempt < 25) setTimeout(() => trackEvent(eventName, params, attempt + 1), 200);
    return;
  }
  window.gtag("event", eventName, params);
}

/* ── Funnel events (story → quiz → paywall → payment) ── */

/** Fired when story narration audio actually starts playing (first time per page) */
export function trackStoryPlayStart(params: { story_id: string; language?: string }) {
  trackEvent("story_play_start", params);
}

/** Fired once when narration passes the halfway point */
export function trackStoryPlayHalf(params: { story_id: string }) {
  trackEvent("story_play_50", params);
}

/** Fired when narration reaches the end */
export function trackStoryCompleted(params: { story_id: string; language?: string }) {
  trackEvent("story_completed", params);
}

/** Fired when the Story Challenge screen opens with questions ready */
export function trackQuizStarted(params: { story_id: string }) {
  trackEvent("quiz_started", params);
}

/** Fired when the Story Challenge is finished */
export function trackQuizCompleted(params: { story_id: string; correct?: number; total?: number }) {
  trackEvent("quiz_completed", params);
}

/** Fired when an upgrade / paywall prompt is shown */
export function trackPaywallViewed(source: string) {
  trackEvent("paywall_viewed", { source });
}

/** Fired when the Razorpay checkout is opened */
export function trackCheckoutStarted(plan: string) {
  trackEvent("checkout_started", { plan });
}

/* ── Typed helpers for key conversion events ── */

/** Fired when a new account is created (email or Google) */
export function trackSignUp(method: "email" | "google") {
  trackEvent("sign_up", { method });
}

/**
 * Fired on each onboarding step transition (reports the step being
 * entered), and for specific interactions worth tracking separately
 * within a step — e.g. clicking/using the Step 2 photo upload control.
 */
export function trackOnboardingStep(step: number, action?: string) {
  trackEvent("onboarding_step", { step, action: action ?? "reached", timestamp: Date.now() });
}

/** Fired when onboarding is completed — also sends a Google Ads conversion */
export function trackOnboardingComplete() {
  trackEvent("onboarding_complete");
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", {
    send_to: "AW-17812500793/zz6UCNW4j88cELni1K1C",
    value: 0,
    currency: "INR",
  });
}

/** Fired every time a story is generated */
export function trackStoryGenerated(params: {
  theme: string;
  language: "English" | "Hindi";
  length: "short" | "medium" | "long";
}) {
  trackEvent("story_generated", params);
}

/** Fired when user clicks any upgrade / pricing CTA */
export function trackUpgradeClick(plan: "monthly" | "yearly", source: string) {
  trackEvent("upgrade_click", { plan, source });
}

/** Fired when a story is shared */
export function trackStoryShared(method: "link" | "whatsapp" | "facebook") {
  trackEvent("story_shared", { method });
}

/** Fired when verification email is requested */
export function trackEmailVerificationRequested() {
  trackEvent("email_verification_requested");
}
