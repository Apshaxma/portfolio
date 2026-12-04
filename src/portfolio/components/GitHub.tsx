import { Github as GitHubIcon } from "lucide-react";
import { PROFILE } from "../data";

export function GitHub() {
  return (
    <a id="github" className="text-link contact-link" href={PROFILE.github}>
      <GitHubIcon aria-hidden="true" size={18} /> GitHub
    </a>
  );
}
