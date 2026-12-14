import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Skill from "./pages/Skill";
import Projects from "./pages/Project";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";

const App = () => {
  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <ParticleBackground />
      <Navbar />
      <Home />
      <Skill />
      <Projects />
      <Footer />
    </div>
  );
};

export default App;