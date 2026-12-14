import React from "react";
import { motion } from "framer-motion";
import "../Styles/Skill.css";

const Skill = () => {
  const categories = [
    {
      title: "Development",
      icon: "💻",
      skills: [
        { name: "React JS", level: "Expert", width: 95 },
        { name: "JavaScript", level: "Advanced", width: 88 },
        { name: "HTML & CSS", level: "Expert", width: 92 },
        { name: "Python", level: "Intermediate", width: 75 },
      ],
    },
    {
      title: "Design & Tools",
      icon: "🎨",
      skills: [
        { name: "UI/UX Design", level: "Creative", width: 85 },
        { name: "Responsive Design", level: "Expert", width: 90 },
        { name: "Git & GitHub", level: "Advanced", width: 85 },
        { name: "VS Code / Figma", level: "Expert", width: 92 },
      ],
    },
    {
      title: "Soft Skills",
      icon: "✨",
      skills: [
        { name: "Problem Solving", level: "Strong", width: 90 },
        { name: "Communication", level: "Excellent", width: 88 },
        { name: "Team Work", level: "Great", width: 92 },
        { name: "Quick Learner", level: "Fast", width: 95 },
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="skills-section" id="skills">
      {/* Background decoration */}
      <div className="skills-bg-blob"></div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="skills-subtitle">What I am good at</p>
          <h2 className="skills-title">
            Technical <span>Skills</span>
          </h2>
        </motion.div>

        <motion.div
          className="skills-container"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((cat, i) => (
            <motion.div
              className="skill-box"
              key={i}
              variants={item}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="skill-box-header">
                <div className="skill-icon-badge">{cat.icon}</div>
                <h3>{cat.title}</h3>
              </div>

              <div className="skill-content">
                {cat.skills.map((s, j) => (
                  <motion.div
                    className="skill-item"
                    key={j}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.1 }}
                  >
                    <div className="skill-top">
                      <span className="skill-name">{s.name}</span>
                      <span className="skill-level">{s.level}</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.width}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + j * 0.1 }}
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skill;