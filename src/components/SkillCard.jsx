import { motion } from "framer-motion";

const skills = [
  { name: "React", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "MongoDB", level: 75 },
  { name: "JavaScript", level: 90 },
];

function Skills() {
  return (
    <section className="skills">
      <h2>My Skills</h2>

      {skills.map((skill, index) => (
        <div key={index} className="skill">
          <p>{skill.name}</p>

          <div className="progress-bar">
            <motion.div
              className="progress"
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ duration: 1 }}
            />
          </div>

        </div>
      ))}
    </section>
  );
}

export default Skills;