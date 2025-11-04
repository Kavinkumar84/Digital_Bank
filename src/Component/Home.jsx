import React from "react";
import { Col, Row } from "react-bootstrap";
import "./Home.css";
import { SiEnvato } from "react-icons/si";
import cardImg from "../assets/card.png";
const Home = () => {
  return (
    <div className="Home1">
      <div className="Header">
        <div className="logo">
          <SiEnvato />
          <div className="logo_name">
            Envato<span className="logo_name2">market</span>
          </div>
        </div>
        <div className="Buy_button">Buy Now</div>
      </div>
      <br />
      <br />
      <br />
      <div className="Home">
        <div className="Home_container">
          <Row>
            <Col lg={6} md={12} sm={12}>
              <div className="Home_Left">
                <div className="Home_Txt1">DIGITAL BANK & INVESTMENT</div>
                <div className="Home_Txt2">
                  Get Easy{" "}
                  <span style={{ color: "#8759F9" }}>Digital Transaction</span>{" "}
                  & safe Investment{" "}
                </div>
                <div className="Home_Txt3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                  leo.
                </div>
                <div className="Left_container_button">
                  <div className="bttn1">Try It Now</div>
                  <div className="bttn2">Learn More</div>
                </div>
              </div>
            </Col>
            <Col lg={6} md={12} sm={12}>
              <div className="Home_Right">
                <div className="card_slanting">
                  <div className="Card_img">
                    <img src={cardImg} alt="" />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Home;
