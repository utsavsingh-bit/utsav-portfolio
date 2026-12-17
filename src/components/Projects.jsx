import { motion } from "motion/react";
import { FolderPlus } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "A responsive personal website built to showcase my technical skills, education and development journey.",
    image: "/portfolio.png",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Vite"
    ],
    status: "In Development"
  }
];


function ProjectCard({ project }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-900/40 hover:border-neutral-500 transition-colors"
    >

      {/* Project Image */}

      <div className="overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full aspect-video object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        />

      </div>

      {/* Project Information */}

      <div className="p-6">

        <div className="flex items-center justify-between gap-4">

          <h3 className="text-2xl font-semibold">
            {project.title}
          </h3>

          <span className="text-xs text-neutral-400 border border-neutral-700 px-3 py-1 rounded-full">
            {project.status}
          </span>

        </div>

        <p className="text-neutral-400 mt-4 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="flex flex-wrap gap-2 mt-6">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs border border-neutral-700 rounded-full px-3 py-1 hover:bg-white hover:text-black transition-colors"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>

    </motion.article>
  );
}


function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-neutral-800"
    >

      <p className="text-neutral-500 text-sm tracking-widest mb-6">
        03 / SELECTED WORK
      </p>

      <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
        Turning ideas into reality.
      </h2>

      <p className="text-neutral-400 mt-6">
        A collection of things I'm building,
        experimenting with and learning from.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-12">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

        <div className="border border-dashed border-neutral-700 rounded-2xl flex flex-col items-center justify-center p-12 text-center min-h-72">

          <FolderPlus className="w-12 h-12 text-neutral-500 mb-6" />

          <h3 className="text-xl font-semibold">
            More projects on the way.
          </h3>

          <p className="text-neutral-500 mt-3">
            Always learning. Always building.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Projects;
