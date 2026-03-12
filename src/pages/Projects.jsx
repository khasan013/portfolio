import ProjectCard from "../components/ProjectCard";

function Projects() {

  const projects = [
    {
      title: "UIU Faculty Review App",
      description: "Students can review university faculty members."
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React and Node.js."
    }
  ];

  return (
    <div className="page">

      <h1>My Projects</h1>

      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
        />
      ))}

    </div>
  );
}

export default Projects;