import { api } from "@/convex/_generated/api";
import { useConvex } from "convex/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { PROFILE } from "../data";

const visitKey = "vly-portfolio-counted";

function VisitorCount() {
  const convex = useConvex();
  const [count, setCount] = useState<number>();

  useEffect(() => {
    const watch = convex.watchQuery(api.portfolio.getVisitorCount, {});
    const unsubscribe = watch.onUpdate(() => {
      try {
        setCount(watch.localQueryResult());
      } catch {
        setCount(undefined);
      }
    });
    try {
      const storage = window.sessionStorage;
      if (!storage.getItem(visitKey)) {
        storage.setItem(visitKey, "1");
        void convex.mutation(api.portfolio.incrementVisitors, {}).catch(() => {
          try {
            storage.removeItem(visitKey);
          } catch {
            // Storage access can change before the request finishes.
          }
        });
      }
    } catch {
      // Skip the increment when the tab cannot store its deduplication marker.
    }
    return unsubscribe;
  }, [convex]);

  return count && count > 0 ? (
    <span>{count.toLocaleString()} visits</span>
  ) : null;
}

export function Footer() {
  const convex = useConvex();

  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        {convex && <VisitorCount />}
        <div>
          <Link to="/resume">Résumé</Link>
          <a href={PROFILE.github}>GitHub</a>
          <Link to="/#top">Back to top</Link>
        </div>
      </div>
    </footer>
  );
}
