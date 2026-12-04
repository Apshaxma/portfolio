import { Link } from "react-router";
import { PageMeta } from "@/portfolio/components/PageMeta";

export default function NotFound() {
  return (
    <main className="portfolio-site missing-page">
      <PageMeta
        title="Page not found"
        description="This portfolio page could not be found."
        noindex
      />
      <div className="site-shell">
        <h1>Page not found</h1>
        <p>
          Browse the portfolio for projects, a résumé and contact information.
        </p>
        <Link className="button button-primary" to="/">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
