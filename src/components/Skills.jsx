import { motion } from "motion/react";
import { FaPython, FaJava } from "react-icons/fa";
import {
  Database,
  BrainCircuit,
  Sparkles
} from "lucide-react";

const skills = [
  {
    name: "Python",
    category: "Programming",
    icon: FaPython
  },
  {
    name: "Java",
    category: "Programming",
    icon: FaJava
  },
  {
    name: "SQL",
    category: "Databases",
    icon: Database
  },
  {
    name: "Machine Learning",
    category: "Data Science",
    icon: BrainCircuit
  },
  {
    name: "Artificial Intelligence",
    category: "Currently Exploring",
    icon: Sparkles
  }
];

const learning = [
  "React",
  "Tailwind CSS",
  "Backend Development"
];


function SkillCard({ name, category, icon: Icon }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group min-w-0 border border-neutral-800 rounded-2xl p-5 md:p-8 hover:bg-neutral-900 hover:border-neutral-500 transition-colors duration-300"
    >

      <Icon className="w-7 h-7 md:w-10 md:h-10 mb-4 md:mb-6 text-neutral-300 group-hover:text-white transition-colors" />
      <h3 className="text-base md:text-xl font-semibold">
        {name}
      </h3>

      <p className="text-neutral-400 text-sm mt-2">
        {category}
      </p>

    </motion.div>
  );
}


function Skills() {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-neutral-800"
    >

      <p className="text-neutral-500 text-sm tracking-widest mb-6">
        02 / TECHNICAL SKILLS
      </p>

      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
        My technical toolkit.
      </h2>

      <p className="text-neutral-400 mt-4 mb-8 md:mb-12 leading-relaxed">
        Technologies I work with and areas I'm
        actively exploring.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">

        {skills.map((skill) => (
          <SkillCard
            key={skill.name}
            name={skill.name}
            category={skill.category}
            icon={skill.icon}
          />
        ))}

      </div>

      <div className="mt-12">
        <h3 className="text-sm tracking-widest text-neutral-500 mb-5">
          CURRENTLY LEARNING
        </h3>

        <div className="flex flex-wrap gap-3">
          {learning.map((technology) => (
            <span
              key={technology}
              className="border border-neutral-700 px-5 py-2 rounded-full text-neutral-300 text-sm"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}

export default Skills;
