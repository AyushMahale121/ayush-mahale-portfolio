import { useEffect } from "react";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

/**
 * Keeps document title and social metadata in sync with the active route.
 * Runs on the client only, so index.html carries the baseline tags for crawlers.
 */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:title", title || "");
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:title", title || "");
      setMeta("name", "twitter:description", description);
    }
  }, [title, description]);
}
