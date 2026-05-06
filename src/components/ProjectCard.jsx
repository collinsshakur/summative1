function ProjectCard({ project, onDelete }) {
  return (
    <div className="project-card">
      <div
        className="project-icon"
        onClick={() => onDelete(project.id)}
      >
        ✖
      </div>

      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;