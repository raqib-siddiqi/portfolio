import React from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiGit,
  DiJava,
  DiHtml5,
  DiJavascript,
  DiPhp,
  DiBootstrap,
  DiStackoverflow,
  DiLaravel,
} from "react-icons/di";
import {
  SiRedis,
  SiFirebase,
  SiNextdotjs,
  SiSolidity,
  SiPostgresql,
  SiCss3,
  SiPhp,
  SiVsco,
  SiVisualstudiocode,
  SiMysql,
  SiFlask,
  SiDjango,
  SiFigma,
  SiLaravel,
  SiJavascript,
  SiMicrosoftaccess,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiWordpress,
  SiElementor,
  SiWoocommerce,
} from "react-icons/si";
function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <DiHtml5/>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiCss3/>
      </Col>      
      <Col xs={4} md={2} className="tech-icons">
        <SiJavascript />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiPhp />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiWordpress/>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiElementor/>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiWoocommerce/>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src="/icons/divi.png" alt="Divi" width="40" />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src="/icons/wpforms.png" alt="WPForms" width="40" />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src="/icons/dokan.png" alt="Dokan" width="40" />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiReact />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiMongodb />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiNextdotjs />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiFlask />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiLaravel />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiMysql />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiPostgresql />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiPython />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiBootstrap />
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiDjango />
      </Col>
    </Row>
  );
}

export default Techstack;
