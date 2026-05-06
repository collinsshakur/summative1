
import './App.css';
import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import EmptyState from "./components/EmptyState";
import { useState } from "react";
function App() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");

  function addProject(project) {
    setProjects((prev) => [...prev, project]);
  }

  function deleteProject(id) {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <Header />

      <AddProjectForm addProject={addProject} />

      <div className="card">
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {filteredProjects.length === 0 ? (
        <EmptyState />
      ) : (
        <ProjectList
          projects={filteredProjects}
          deleteProject={deleteProject}
        />
      )}
    </div>
  );
}

export default App;