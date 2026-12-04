import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router";
import { PROFILE } from "../data";

const VisitorCount = lazy(async () => {
  try {
    return await import("./VisitorCount");
  } catch {
    return { default: () => null };
  }
});

export function Footer() {
  const [showCounter, setShowCounter] = useState(false);

  useEffect(() => {
    if (!import.meta.env.VITE_CONVEX_URL) return;
    // Keep the optional counter and its socket out of the initial render.
    const timer = window.setTimeout(() => setShowCounter(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        {showCounter && (
          <Suspense fallback={null}>
            <VisitorCount />
          </Suspense>
        )}
        <div>
          <Link to="/resume">Résumé</Link>
          <a href={PROFILE.github}>GitHub</a>
          <Link to="/#top">Back to top</Link>
        </div>
      </div>
    </footer>
  );
}
