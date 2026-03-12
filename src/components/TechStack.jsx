import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaJs, FaDatabase } from "react-icons/fa";

function TechStack() {

  const tech = [
    { icon: <FaReact />, name: "React" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaDatabase />, name: "MongoDB" }
  ];

  return (
    <div className="tech-stack">

      {tech.map((item, index) => (
        <motion.div
          key={index}
          className="tech-icon"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {item.icon}
          <p>{item.name}</p>
        </motion.div>
      ))}

    </div>
  );
}

export default TechStack;