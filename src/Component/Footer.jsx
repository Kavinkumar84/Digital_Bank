import React from 'react';
import './Footer.css'; 
import googlePlay from '../assets/googleplay.png';
import appStore from '../assets/appstore.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="logo-section">
          <div className="logo-icon">$=</div>
          <h2>Abang</h2>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
        <div className="download-buttons">
          <img src={googlePlay} alt="Google Play" />
          <img src={appStore} alt="App Store" />
        </div>
      </div>

      <div className="footer-links">
        <div className="link-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#features">Our Features</a></li>
            <li><a href="#apps-fees">Apps Fees</a></li>
            <li><a href="#request-features">Request Features</a></li>
          </ul>
        </div>

        <div className="link-section">
          <h4>Information</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#gallery">Our Gallery</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="link-section">
          <h4>Stay Tuned With Us</h4>
          <ul className="social-links">
            <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
