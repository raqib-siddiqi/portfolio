import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Raqib Ahmed </span>
            from <span className="purple"> Sukkur, Pakistan.</span>
            <br />
            I previously worked in <b className="purple">CraftiFem</b> as a Web Developer Intern under the <b className="purple">Punjab Information Technology Board National Expansion Plan</b>.
            <br />
            I’m a Computer Science graduate from Shah Abdul Latif University, Khairpur. I have hands-on experience in modern web technologies and have completed professional certifications from <b className="pur">Sukkur IBA University</b>.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing stories, Jokes
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
