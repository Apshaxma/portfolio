import type { Project } from "../data";

export function ProjectImage({
  project,
  full = false,
}: {
  project: Project;
  full?: boolean;
}) {
  const src = `${import.meta.env.BASE_URL}projects/${project.id}${full ? "" : "-card"}`;
  const maxWidth = full ? 1280 : 960;
  return (
    <img
      src={`${src}-640.webp`}
      srcSet={`${src}-640.webp 640w, ${src}-${maxWidth}.webp ${maxWidth}w`}
      sizes={
        full
          ? "(max-width: 980px) 90vw, 940px"
          : "(max-width: 740px) calc(100vw - 3rem), (max-width: 1264px) 43vw, 560px"
      }
      alt={project.screenshot.alt}
      width={full ? project.screenshot.width : 960}
      height={full ? project.screenshot.height : 480}
      loading={full ? "eager" : "lazy"}
      fetchPriority={full ? "high" : "low"}
      decoding="async"
    />
  );
}
