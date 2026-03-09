import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import infovaly from "../../Assets/Projects/infovaly.png";
import OBE from "../../Assets/Projects/OBE.png";
import pos from "../../Assets/Projects/pos.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Library Management System"
              description="Built with HTML, CSS, PHP, and JavaScript, our Library Management System offers seamless book tracking, user management, and efficient library operations, ensuring a smooth and organized experience for librarians and patrons alike."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Learning Management System"
              description="Our Learning Management System, crafted with HTML, CSS, PHP, and JavaScript, empowers educators to create engaging online courses, track student progress, and facilitate interactive learning experiences, fostering academic success in the digital age."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Services Website"
              description="Experience our dynamic Services Website, meticulously crafted with HTML, CSS, PHP, and JavaScript, offering clients an immersive journey through our offerings, tailored for seamless exploration and engagement."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Services website on wordpress"
              description="Discover our client-centric Services Website, powered by WordPress, offering a user-friendly interface and dynamic content presentation. Explore our offerings effortlessly and connect with us seamlessly for unparalleled service experiences."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="E-Commerce Website"
              description="Experience our sleek E-commerce Website, built on WordPress, offering a seamless shopping experience with intuitive navigation and secure transactions. Browse our wide range of products and enjoy hassle-free online shopping tailored just for you."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Multi-Vendor E-Commerce Website"
              description="Explore our vibrant Multivendor Arts and Crafts Marketplace, crafted on WordPress, where artisans showcase their creations in a dynamic online platform. Discover unique handcrafted treasures and support independent artists, all in one convenient destination."
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={infovaly}
              isBlog={false}
              title="Tech Services Website"
              description="another project about tech services which is showing the services of tech company.Infovally’s tech services website, developed as a freelance project, showcases innovative IT solutions. It features web development, software solutions, and IT consulting services. The site is designed for performance, security, and scalability. With a modern UI and user-friendly experience, it enhances digital presence. This project reflects expertise in creating professional and efficient tech platforms."
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={OBE}
              isBlog={false}
              title="Accederation System On django Python"
              description="The Python Django-based Acceleration System is a dynamic web application designed for efficient data processing and management. Built as a freelance project, it ensures high performance, scalability, and security. The system automates processes, enhancing speed and accuracy in operations. With a user-friendly interface, it simplifies data handling and workflow management. This project showcases expertise in Django, backend development, and system optimization."
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={pos}
              isBlog={false}
              title="Point of Sale on Laravel"
              description="The Laravel-based POS (Point of Sale) system is a robust and efficient solution for managing sales, inventory, and transactions. Developed as a freelance project, it ensures seamless business operations with a user-friendly interface. The system supports real-time sales tracking, invoice generation, and multi-user access. Secure and scalable, it enhances business efficiency and productivity. This project highlights expertise in Laravel, database management, and backend development"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
