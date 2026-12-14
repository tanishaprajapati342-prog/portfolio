import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
      {/* ===== EMBEDDED CSS ===== */}
      <style>{`
        /* ===============================================
           FOOTER — Dark Violet Theme
           =============================================== */
        .footer {
          position: relative;
          background: transparent;
          color: #94a3b8;
          padding: 60px 8% 25px;
          border-top: 1px solid rgba(168, 85, 247, 0.15);
          overflow: hidden;
          font-family: "Poppins", "Segoe UI", sans-serif;
        }

        .footer::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(168, 85, 247, 0.6),
            transparent
          );
        }

        .footer-bg-blob {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.12), transparent 70%);
          border-radius: 50%;
          bottom: -250px;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
          filter: blur(80px);
          animation: footerBlobFloat 12s infinite ease-in-out;
        }

        @keyframes footerBlobFloat {
          0%, 100% { transform: translateX(-50%) scale(1); }
          50% { transform: translateX(-50%) scale(1.2); }
        }

        /* ===== CONTAINER ===== */
        .footer-container {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.2fr 1.5fr 1fr;
          gap: 40px;
          align-items: center;
          padding-bottom: 40px;
        }

        /* ===== BRAND (LEFT) ===== */
        .footer-brand {
          text-align: left;
        }

        .footer-logo {
          font-size: 1.9rem;
          font-weight: 800;
          background: linear-gradient(135deg, #818cf8, #a855f7, #ec4899);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 10px 0;
          letter-spacing: -0.5px;
          animation: shineLogo 4s linear infinite;
        }

        @keyframes shineLogo {
          0%, 100% { background-position: 0% center; }
          50% { background-position: 100% center; }
        }

        .footer-tagline {
          font-size: 0.9rem;
          color: #64748b;
          margin: 0;
          line-height: 1.6;
          max-width: 280px;
        }

        /* ===== SOCIAL (CENTER) ===== */
        .footer-social-section {
          text-align: center;
        }

        .footer-title {
          color: #e2e8f0;
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin: 0 0 18px 0;
        }

        .footer-social {
          display: flex;
          justify-content: center;
          gap: 18px;
          margin-bottom: 16px;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #14142e;
          border: 1.5px solid rgba(168, 85, 247, 0.25);
          color: #c4b5fd;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .social-icon:hover {
          background: linear-gradient(135deg, #6366f1, #a855f7);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 12px 30px rgba(168, 85, 247, 0.5);
        }

        .footer-email {
          font-size: 0.85rem;
          color: #64748b;
          margin: 0;
          word-break: break-all;
        }

        /* ===== BACK TO TOP (RIGHT) ===== */
        .footer-top-section {
          text-align: right;
        }

        .top-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: transparent;
          border: 1.5px solid rgba(168, 85, 247, 0.4);
          color: #c4b5fd;
          border-radius: 50px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 600;
          font-family: inherit;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .top-btn:hover {
          background: linear-gradient(135deg, #6366f1, #a855f7);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 12px 30px rgba(168, 85, 247, 0.5);
        }

        /* ===== COPYRIGHT ===== */
        .footer-copyright {
          position: relative;
          z-index: 2;
          text-align: center;
          padding-top: 25px;
        }

        .footer-divider {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(168, 85, 247, 0.3),
            transparent
          );
          margin-bottom: 22px;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .footer-copyright p {
          font-size: 0.8rem;
          color: #64748b;
          letter-spacing: 0.5px;
          margin: 0;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 992px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 35px;
            text-align: center;
          }

          .footer-brand,
          .footer-top-section {
            text-align: center;
          }

          .footer-tagline {
            max-width: 100%;
            margin: 0 auto;
          }
        }

        @media (max-width: 600px) {
          .footer {
            padding: 50px 6% 20px;
          }

          .footer-logo {
            font-size: 1.6rem;
          }

          .footer-tagline {
            font-size: 0.85rem;
          }

          .footer-title {
            font-size: 0.9rem;
            letter-spacing: 1.5px;
          }

          .footer-social {
            gap: 12px;
          }

          .social-icon {
            width: 42px;
            height: 42px;
          }

          .footer-email {
            font-size: 0.78rem;
          }

          .top-btn {
            padding: 11px 20px;
            font-size: 0.85rem;
          }

          .footer-copyright p {
            font-size: 0.75rem;
          }
        }
      `}</style>

      {/* ===== FOOTER JSX ===== */}
      <footer className="footer">
        <div className="footer-bg-blob"></div>

        <motion.div
          className="footer-container"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left: Brand */}
          <motion.div className="footer-brand" variants={item}>
            <h2 className="footer-logo">Portfolio</h2>
            <p className="footer-tagline">
              Building digital experiences with passion.
            </p>
          </motion.div>

          {/* Center: Social */}
          <motion.div className="footer-social-section" variants={item}>
            <h3 className="footer-title">Connect</h3>
            <div className="footer-social">
              <motion.a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="GitHub"
              >
                <Github size={22} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/tanisha-prajapati-a338192a3?"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </motion.a>
              <motion.a
                href="mailto:tanishaprajapati342@gmail.com"
                className="social-icon"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Email"
              >
                <Mail size={22} />
              </motion.a>
            </div>
            <p className="footer-email">tanishaprajapati342@gmail.com</p>
          </motion.div>

          {/* Right: Back to Top */}
          <motion.div className="footer-top-section" variants={item}>
            <motion.button
              onClick={scrollToTop}
              className="top-btn"
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp size={18} />
              <span>Back to Top</span>
            </motion.button>
          </motion.div>
        </motion.div>

        <div className="footer-copyright">
          <div className="footer-divider"></div>
          <p>© 2026 Tanisha Prajapati. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;