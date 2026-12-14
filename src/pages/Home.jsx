import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import "../Styles/Home.css";
import About from "./About";
import Contact from "./Contact";

function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <>
      <section id="home" className="main">
        {/* Animated Background */}
        <div className="bg-gradient"></div>
        <div className="floating-shapes">
          <span className="shape shape1"></span>
          <span className="shape shape2"></span>
          <span className="shape shape3"></span>
          <span className="shape shape4"></span>
        </div>
        <div className="grid-pattern"></div>

        {/* Main Content */}
        <motion.div
          className="content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="greeting" variants={item}>
            <span className="wave">👋</span> Hello, I'm
          </motion.div>

          <motion.h1 variants={item}>
            <span className="name-gradient">Tanisha Prajapati</span>
          </motion.h1>

          <motion.div className="role" variants={item}>
            <TypeAnimation
              sequence={[
                "Creative Professional",
                2000,
                "Web Developer",
                2000,
                "UI/UX Designer",
                2000,
                "Problem Solver",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p variants={item}>
            Welcome to my portfolio. I create, learn, and solve real-world
            problems with passion and dedication.
          </motion.p>

          <motion.div className="btn-group" variants={item}>
            <motion.button
              className="btn"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects →
            </motion.button>
            <motion.button
              className="btn btn-outline"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div className="stats" variants={item}>
            <div className="stat">
              <h4>10+</h4>
              <p>Projects</p>
            </div>
            <div className="stat">
              <h4>5+</h4>
              <p>Skills</p>
            </div>
            <div className="stat">
              <h4>100%</h4>
              <p>Dedication</p>
            </div>
          </motion.div>
        </motion.div>

   
      </section>

      <About />
      <Contact />
    </>
  );
}

export default Home;