function pageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!/^https?:\/\/[^/]/i.test(s) || /[\s\\\u0000-\u001f]/.test(s)) return "";
  try {
    const u = new URL(s);
    if (u.username || u.password || s.includes("#") || u.href.length >= 2048) return "";
    return u.href;
  } catch {
    return "";
  }
}
function escapeMarkup(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function calculate(raw) {
  let origin = "";
  const urls = new Set(),
    skips = [];
  for (const [i, s] of raw.split(/\r?\n/).entries()) {
    if (!s.trim()) continue;
    const url = pageUrl(s);
    if (url && !origin) origin = new URL(url).origin;
    if (!url || urls.has(url) || new URL(url).origin !== origin || urls.size >= 50000)
      skips.push(i + 1);
    else urls.add(url);
  }
  const count = urls.size;
  const text = count
    ? [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...Array.from(urls, (url) => "  <url><loc>" + escapeMarkup(url) + "</loc></url>"),
        "</urlset>",
      ].join("\n")
    : "";
  return {
    text,
    count,
    metric: count + (count === 1 ? " URL" : " URLs"),
    status:
      (count ? count + " included" : "Enter a valid URL") +
      (skips.length
        ? " · Skipped lines " + skips.slice(0, 8).join(", ") + (skips.length > 8 ? "…" : "")
        : ""),
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
