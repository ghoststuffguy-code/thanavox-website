import { GOOGLE_PLAY_URL, PLAY_CTA_COMING_SOON, PLAY_CTA_LIVE } from "./site-config.js";

function liveStoreUrl(value) {
  if (typeof value !== "string" || value.trim() === "") return "";
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.href;
  } catch {
    return "";
  }
}

export function mountPlayCtas() {
  const href = liveStoreUrl(GOOGLE_PLAY_URL);

  document.querySelectorAll("[data-play-cta]").forEach((node) => {
    const label = node.querySelector("[data-play-label]");
    if (!href) {
      if (label) label.textContent = PLAY_CTA_COMING_SOON;
      return;
    }

    const link = document.createElement("a");
    link.className = node.className;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.playCta = "live";
    link.innerHTML = node.innerHTML;
    const liveLabel = link.querySelector("[data-play-label]");
    if (liveLabel) liveLabel.textContent = PLAY_CTA_LIVE;
    node.replaceWith(link);
  });

  if (href) {
    document.querySelectorAll(".only-beta").forEach((node) => node.remove());
  }
}
