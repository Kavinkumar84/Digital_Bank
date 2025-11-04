import React from "react";
import "./Footer.css";
import googlePlay from "../assets/googleplay.png";
import appStore from "../assets/appstore.png";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Col, Row } from "react-bootstrap";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-container">
        <Row>
          <Col lg={3}>
            <div className="footer-left">
              <div className="footer-logo">
                <span className="footer-icon">≡</span>
                <h2>Abang</h2>
              </div>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis.
              </p>
              <div className="store-buttons">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                />
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="App Store"
                />
              </div>
            </div>
          </Col>
          <Col lg={3}>
            <div className="footer-links">
              <h3>Quick Links</h3>
              <ul>
                <li>Our Services</li>
                <li>Our Features</li>
                <li>Apps Fees</li>
                <li>Request Features</li>
              </ul>
            </div>
          </Col>
          <Col lg={3}>
            <div className="footer-links">
              <h3>Information</h3>
              <ul>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Our Gallery</li>
                <li>FAQ</li>
              </ul>
            </div>
          </Col>
          <Col lg={3}>
            <div className="footer-social">
              <h3>Stay Tuned With Us</h3>
              <ul>
                <li>
                  <FaFacebookF /> Facebook
                </li>
                <li>
                  <FaTwitter /> Twitter
                </li>
                <li>
                  <FaLinkedinIn /> LinkedIn
                </li>
              </ul>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Footer;
