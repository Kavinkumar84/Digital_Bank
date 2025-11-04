import React from "react";
import "./CardContainer.css";
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import { Col, Row } from "react-bootstrap";
const CardContainer = () => {
  return (
    <div className="CardContainer">
      <div className="Card_Container">
        <Row>
          <Col lg={4} md={6}>
            <div className="Register_container">
              <img src={img1} alt="" />
              <div className="card_txt1">Register Account</div>
              <div className="card_txt2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className="Register_container">
              <img src={img2} alt="" />
               <div className="card_txt1">Request a Card</div>
              <div className="card_txt2">Lorem ipsum dolor sit amet, consectetur adipiscing elit</div>
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className="Register_container">
              <img src={img3} alt="" />
               <div className="card_txt1">We Delivery Card</div>
              <div className="card_txt2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default CardContainer;
