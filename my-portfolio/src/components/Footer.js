import React from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  // Debug
  console.log("GITHUB:", process.env.REACT_APP_GITHUB_URL);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>Ubed<span>.dev</span></h2>
        </div>

        <div className="footer-socials">
          <a
            href={`https://github.com/${process.env.REACT_APP_GITHUB_URL}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href={`https://linkedin.com/in/${process.env.REACT_APP_LINKEDIN_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href={`https://instagram.com/${process.env.REACT_APP_INSTAGRAM_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href={`mailto:${process.env.REACT_APP_EMAIL}`}
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} <span>Ubed.dev</span> | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
