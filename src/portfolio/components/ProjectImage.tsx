import type { Project } from "../data";

export function ProjectImage({
  project,
  full = false,
}: {
  project: Project;
  full?: boolean;
}) {
  const src = `${import.meta.env.BASE_URL}projects/${project.id}`;
  return (
    <img
      src={`${src}-640.webp`}
      srcSet={`${src}-640.webp 640w, ${src}-1280.webp 1280w`}
      sizes={
        full
          ? "(max-width: 980px) 90vw, 940px"
          : "(max-width: 740px) 92vw, (max-width: 1230px) 46vw, 565px"
      }
      alt={project.screenshot.alt}
      width={project.screenshot.width}
      height={project.screenshot.height}
      loading={full ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
