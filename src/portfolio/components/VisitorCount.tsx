import { api } from "@/convex/_generated/api";
import { ConvexReactClient } from "convex/react";
import { useEffect, useState } from "react";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL);

const visitKey = "vly-portfolio-counted";

export default function VisitorCount() {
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
  }, []);

  return count && count > 0 ? (
    <span>{count.toLocaleString()} visits</span>
  ) : null;
}
