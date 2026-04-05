import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <img src={project.coverImage} alt={project.title} className="project-cover" />
      <div className="project-content">
        <div className="project-meta">
          <span>{project.category}</span>
          <strong>{project.status}</strong>
        </div>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className="tech-list">
          {project.techStack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-footer">
          <strong>{project.price}</strong>
          <Link to={`/projects/${project.slug}`}>View Details</Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
