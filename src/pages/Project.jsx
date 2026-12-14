import React from "react";
import { motion } from "framer-motion";
import "../Styles/Project.css";

const Projects = () => {
  const projectData = [
    {
      title: "Quiz Maker SPA",
      description:
        "A dynamic quiz application built with React, featuring real-time score tracking and navigation.",
      tech: ["React", "CSS", "JavaScript"],
      link: "#",
      featured: false,
    },
    {
      title: "MERN Authentication",
      description:
        "A secure Full-Stack Authentication System using JWT stateless session management and Bcrypt password hashing.",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      link: "#",
      featured: true,
    },
    {
      title: "E-commerce Website",
      description:
        "A high-performance food delivery platform integrating seamless shopping with real-time ordering and robust backend architecture.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      link: "#",
      featured: true,
    },
    {
      title: "Media Compressor",
      description:
        "A browser-based tool utilizing WebAssembly (FFmpeg.wasm) with a drag-and-drop interface for fast client-side media compression.",
      tech: ["React", "FFmpeg.wasm", "Tailwind"],
      link: "#",
      featured: false,
    },
    {
      title: "Reel Generator (AI Template)",
      description:
        "Automated short video reel creator leveraging the Canvas API and Remotion for social media content workflows.",
      tech: ["React", "Canvas API", "Remotion", "Node.js"],
      link: "#",
      featured: false,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const cardItem = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="project" className="projects-section">
      {/* Background decoration */}
      <div className="projects-bg-blob blob-a"></div>
      <div className="projects-bg-blob blob-b"></div>

      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="subtitle">FEATURED WORK</span>
          <h2 className="section-title">
            Projects that <span className="highlight">Deliver Impact</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="projects-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projectData.map((project, index) => (
            <motion.div
              className={`project-card ${
                project.featured ? "featured-card" : ""
              }`}
              key={index}
              variants={cardItem}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {project.featured && (
                <div className="featured-badge">★ Featured</div>
              )}

              <div className="project-top">
                <div className="folder-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <a
                  href={project.link}
                  aria-label="External Link"
                  className="external-link"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <div className="project-footer">
                <div className="tech-stack">
                  {project.tech.map((skill, i) => (
                    <span key={i} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;