/** Keep in sync with the static <title>/<meta> in index.html (used before JS runs and by crawlers). */
export const HOME_TITLE = "Siddharth Manchanda | Business Strategy, Project Management & AI Innovation";
export const HOME_DESCRIPTION =
  "Explore Siddharth Manchanda's professional experience, academic qualifications, AI innovation projects, publications, and expertise in project management, business strategy, and digital transformation.";

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute(attr, value);
}

/** Unique title + description per view (home and each project page). */
export function setPageMeta(title: string, description: string) {
  document.title = title;
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", description);
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('meta[name="twitter:description"]', "content", description);
}
