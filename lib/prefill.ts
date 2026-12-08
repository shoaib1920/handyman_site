export type Prefill = Partial<{ job: string; size: string; urgency: string; estimate: string }>;
const KEY = "nh-prefill";

/** Hand job details to the quote form, even across pages. */
export function sendPrefill(d: Prefill) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(d));
  } catch {}
  window.dispatchEvent(new CustomEvent("nh:prefill", { detail: d }));
}

export function takePrefill(): Prefill | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
