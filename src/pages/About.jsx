import React from "react";
import { motion } from "framer-motion";
import "../Styles/About.css";

function About() {
  const skills = [
    { icon: "💻", title: "Experience", sub: "2+ Years", desc: "Frontend Development" },
    { icon: "⚛️", title: "React JS", sub: "Expert", desc: "Frontend" },
    { icon: "🐍", title: "Python", sub: "Backend", desc: "Logic & APIs" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="about">
      {/* Subtle background decor */}
      <div className="about-bg-blob"></div>

      <motion.div
        className="about-container"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* LEFT: Profile Image */}
        <motion.div className="about-image-wrap" variants={item}>
          <motion.div
            className="image-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          ></motion.div>

          <motion.div
            className="image-circle"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <img src="/profile.jpg" alt="Tanisha Prajapati" />
          </motion.div>

          {/* Floating badges */}
          <motion.div
            className="badge badge1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            💼 2+ Years
          </motion.div>
          <motion.div
            className="badge badge2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            ⚡ Quick Learner
          </motion.div>
        </motion.div>

        {/* RIGHT: Content */}
        <div className="about-content">
          <motion.p className="about-label" variants={item}>
            GET TO KNOW
          </motion.p>

          <motion.h2 variants={item}>
            About <span>Me</span>
          </motion.h2>

          {/* Skill Cards */}
          <motion.div className="skill-cards" variants={item}>
            {skills.map((s, i) => (
              <motion.div
                className="skill-card"
                key={i}
                whileHover={{ y: -8, boxShadow: "0 20px 45px rgba(251,146,60,0.25)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="skill-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p className="skill-sub">{s.sub}</p>
                <p className="skill-desc">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p className="about-text" variants={item}>
            I am a highly motivated Web Developer based in Kota, Rajasthan. My
            passion lies in crafting visually stunning and highly functional
            web applications. With expertise in <strong>React</strong> and{" "}
            <strong>Python</strong>, I love turning complex ideas into seamless
            user experiences. Beyond code, I have a keen eye for modern and
            aesthetic design.
          </motion.p>

          <motion.div className="about-btns" variants={item}>
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Talk
            </motion.button>
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;