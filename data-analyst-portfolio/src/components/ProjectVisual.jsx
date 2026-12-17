import { FiArrowRight } from "react-icons/fi";

export default function ProjectVisual({ project, loading = "lazy" }) {
  if (project.image)
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        width="1280"
        height="720"
        loading={loading}
      />
    );

  return (
    <figure className="pipeline-visual" aria-label={project.visual.label}>
      <figcaption>{project.visual.label}</figcaption>
      <ol>
        {project.visual.stages.map((stage, index) => (
          <li key={stage}>
            {index > 0 && <FiArrowRight aria-hidden="true" />}
            <span>{stage}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
