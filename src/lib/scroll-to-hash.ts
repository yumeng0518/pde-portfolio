export function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  if (!hash.startsWith("#")) return false;

  const target = document.getElementById(hash.slice(1));
  if (!target) return false;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "instant" : behavior, block: "start" });
  if (window.location.hash !== hash) window.history.pushState(null, "", hash);
  return true;
}
