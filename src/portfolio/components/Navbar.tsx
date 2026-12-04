import { Command, Menu, Terminal, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { NAV_LINKS, PROFILE } from "../data";

export function Navbar({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-shell nav-inner">
        <Link className="identity" to="/" onClick={() => setExpanded(false)}>
          <span className="brand-mark">
            <Terminal size={19} aria-hidden="true" />
          </span>
          <span>{PROFILE.name}</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="icon-button menu-toggle"
          aria-label={expanded ? "Close menu" : "Open menu"}
          aria-expanded={expanded}
          aria-controls="primary-navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={expanded ? "nav-links is-open" : "nav-links"}
        >
          {NAV_LINKS.map(({ id, label }) => (
            <Link
              to={{ pathname: "/", hash: id }}
              key={id}
              onClick={() => setExpanded(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className="button nav-resume"
            to="/resume"
            onClick={() => setExpanded(false)}
          >
            Résumé
          </Link>
          {onOpenPalette && (
            <button
              type="button"
              className="icon-button palette-toggle"
              aria-label="Open command palette"
              title="Open command palette (Ctrl or Command + K)"
              onClick={onOpenPalette}
            >
              <Command size={17} aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
