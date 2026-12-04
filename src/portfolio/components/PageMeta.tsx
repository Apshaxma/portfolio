import { useEffect } from "react";
import { PROFILE } from "../data";

const defaultDescription =
  "Explore Ashutosh Sharma’s engineering case studies in machine learning, agent orchestration, retrieval and multimodal AI.";

export function PageMeta({
  title,
  description = defaultDescription,
  path = "",
  noindex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  noindex?: boolean;
}) {
  useEffect(() => {
    const pageTitle = title
      ? `${title} | ${PROFILE.name}`
      : `${PROFILE.name} — ${PROFILE.role}`;
    const url = new URL(path, PROFILE.website).href;
    document.title = pageTitle;
    const tags = [
      ['meta[name="description"]', "content", description],
      [
        'meta[name="robots"]',
        "content",
        noindex ? "noindex, follow" : "index, follow",
      ],
      ['meta[property="og:title"]', "content", pageTitle],
      ['meta[property="og:description"]', "content", description],
      ['meta[property="og:url"]', "content", url],
    ];
    for (const [selector, attr, value] of tags)
      document.querySelector(selector)?.setAttribute(attr, value);
    const existing = document.querySelector('link[rel="canonical"]');
    if (noindex) {
      existing?.remove();
    } else {
      const canonical =
        existing ?? document.head.appendChild(document.createElement("link"));
      canonical.setAttribute("rel", "canonical");
      canonical.setAttribute("href", url);
    }
  }, [title, description, path, noindex]);
  return null;
}
