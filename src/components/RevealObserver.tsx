"use client";

import { useEffect } from "react";

/**
 * Mounted once in the root layout. Progressively enhances every element
 * with the `.reveal` class (see globals.css) using IntersectionObserver.
 * Content is real, server-rendered HTML either way — this only adds a
 * cosmetic fade/slide-in, so it never hides content from crawlers or
 * users with JS disabled beyond the initial paint.
 */
export default function RevealObserver() {
  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    const setup = window.setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );

      document.querySelectorAll(".reveal").forEach((element) => observer?.observe(element));
    }, 0);

    return () => {
      window.clearTimeout(setup);
      observer?.disconnect();
    };
  }, []);

  return null;
}
