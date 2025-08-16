import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Container, Row, Col } from 'react-bootstrap';
import { Container, ProgressBar } from 'react-bootstrap';
import { Container, Form, Button } from 'react-bootstrap'
import { Container } from 'react-bootstrap';

export function MyNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="md" collapseOnSelect>
      <Container>
        <Navbar.Brand href="#home">MyPortfolio</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    );
}

export default function HeroSection() {
  return (
    <div id="home" className="bg-light text-center py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <h1>Hello, I'm <span style={{ color: '#0d6efd' }}>Your Name</span></h1>
            <p className="lead">Frontend Developer | React Enthusiast</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default function AboutSection() {
  return (
    <div id="about" className="py-5">
      <Container>
        <h2 className="text-center mb-4">About Me</h2>
        <Row className="align-items-center">
          <Col md={4}>
            <Image src="profile.jpg" roundedCircle fluid />
          </Col>
          <Col md={8}>
            <p>I am a passionate developer specializing in React and modern web development...</p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

const projects = [
  { title: 'Project One', description: 'Description here', image: 'project1.jpg' },
  { title: 'Project Two', description: 'Description here', image: 'project2.jpg' },
];

export default function ProjectsSection() {
  return (
    <div id="projects" className="bg-light py-5">
      <Container>
        <h2 className="text-center mb-4">Projects</h2>
        <Row>
          {projects.map((project, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card>
                <Card.Img variant="top" src={project.image} />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <div id="skills" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Skills</h2>
        <p>React</p>
        <ProgressBar now={90} label="90%" className="mb-3" />
        <p>JavaScript</p>
        <ProgressBar now={80} label="80%" className="mb-3" />
        <p>Bootstrap</p>
        <ProgressBar now={85} label="85%" />
      </Container>
    </div>
  );
}

export default function ContactSection() {
  return (
    <div id="contact" className="bg-light py-5">
      <Container>
        <h2 className="text-center mb-4">Contact Me</h2>
        <Form>
          <Form.Group className="mb-3">
            <Form.Control type="text" placeholder="Your Name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="email" placeholder="Your Email" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control as="textarea" rows={3} placeholder="Your Message" />
          </Form.Group>
          <Button variant="primary" type="submit">Send</Button>
        </Form>
      </Container>
    </div>
  );
}