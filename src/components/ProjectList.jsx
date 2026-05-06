import ProjectCard from "./ProjectCard";

function ProjectList({ projects, deleteProject }) {
  return (
    <div className="card">
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          project={p}
          onDelete={deleteProject}
        />
      ))}
    </div>
  );
}

export default ProjectList;