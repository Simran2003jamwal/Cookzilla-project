import React from "react";
import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="footer">

      {/* FULL WIDTH BACKGROUND */}
      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-box">
            <h2 className="footer-logo">Cookzilla</h2>
            <p>
              Cookzilla is your all-in-one cooking companion. Discover delicious
              recipes, expert chefs, and easy-to-follow cooking inspiration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-box">
            <h3>Quick Links</h3>
           <ul>
  <li><Link to="/">Home</Link></li>
  <li><Link to="/recipe">Recipe</Link></li>
  <li><Link to="/portfolio">Portfolio</Link></li>
  <li><Link to="/contact">Contact</Link></li>
</ul>
          </div>

          {/* Contact */}
          <div className="footer-box">
            <h3>Contact</h3>
            <p>
              <FontAwesomeIcon icon={faLocationDot} /> India
            </p>
            <p>
              <FontAwesomeIcon icon={faPhone} /> +91 98765 43210
            </p>
            <p>
              <FontAwesomeIcon icon={faEnvelope} /> support@cookzilla.com
            </p>
          </div>

          {/* Follow Us */}
          <div className="footer-box">
            <h3>Follow Us</h3>
            <div className="footer-social">
              <FontAwesomeIcon icon={faFacebook} />
              <FontAwesomeIcon icon={faInstagram} />
              <FontAwesomeIcon icon={faTwitter} />
              <FontAwesomeIcon icon={faYoutube} />
            </div>
          </div>

        </div>

        {/* COPYRIGHT INSIDE CONTAINER */}
        <div className="footer-copy">
          © 2026 <span>Cookzilla</span>. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;