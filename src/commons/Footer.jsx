import React from 'react';
import "./Footer.css";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="aiexam-footer">
      <div className="footer-content">

        <div className="footer-section about">
          <h3>AI-Exam Portal</h3>
          <p>
            Beyond exams, towards excellence — where AI meets education, and students meet success. 🚀
          </p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/facility">Our Facility</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/result">Result</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>📍 802301 Ara, Bihar</p>
          <p>📞 +91 6203475080</p>
          <p>📧 <a href="mailto:info@ai-examportal.co.in">info@ai-examportal.co.in</a></p>

          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://youtube.com" aria-label="YouTube"><FaYoutube /></a>
            <a href="https://github.com" aria-label="GitHub"><FaGithub /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 AI-Exam Portal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;