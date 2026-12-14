import React, { useState } from "react";
import { motion } from "framer-motion";
import "../Styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setTimeout(() => setStatus(""), 3000);
      return;
    }

    setStatus("success");
    console.log("Form Submitted:", formData);

    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setStatus("");
    }, 2000);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const contactInfo = [
    { icon: "📧", label: "Email", value: "tanishaprajapati342@gmail.com" },
    { icon: "📱", label: "Phone", value: "+91 8302793241" },
    { icon: "📍", label: "Location", value: "Kota, Rajasthan" },
  ];

  return (
    <section id="contact" className="contact-section">
      {/* Background decoration */}
      <div className="contact-bg-blob blob-c1"></div>
      <div className="contact-bg-blob blob-c2"></div>

      <div className="contact-wrapper">
        {/* Header */}
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2 className="contact-heading">
            Let's <span>Work Together</span>
          </h2>
          <p className="contact-subtext">
            Have a project in mind? Let's build something great together.
          </p>
        </motion.div>

        {/* Grid: Info + Form */}
        <motion.div
          className="contact-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Left: Info */}
          <motion.div className="contact-info" variants={item}>
            {contactInfo.map((info, i) => (
              <motion.div
                className="info-card"
                key={i}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="info-icon">{info.icon}</div>
                <div>
                  <p className="info-label">{info.label}</p>
                  <p className="info-value">{info.value}</p>
                </div>
              </motion.div>
            ))}

            <motion.div className="social-links" variants={item}>
              {["GitHub", "LinkedIn", "Twitter"].map((s, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="social-link"
                  whileHover={{ y: -5, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="contact-form"
            variants={item}
          >
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="contact-input"
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="contact-input"
              />
            </div>

            <div className="input-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                className="contact-textarea"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="contact-btn"
              disabled={status === "success"}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              {status === "success" ? "✓ Message Sent!" : "Send Message →"}
            </motion.button>

            {status === "error" && (
              <motion.p
                className="contact-error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                ⚠️ Please fill in all fields.
              </motion.p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;