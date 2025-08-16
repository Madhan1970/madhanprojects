import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Row, Col, Card, Button, Form } from 'react-bootstrap';

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="md" fixed="top">
        <Container>
          <Navbar.Brand href="#home">MyPortfolio</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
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

      {/* Hero Section */}
      <section id="home" className="py-5 text-center" style={{ marginTop: '56px' }}>
        <Container>
          <h1 className="display-4">Hi, I'm John Doe</h1>
          <p className="lead">A passionate Web Developer</p>
          <Button variant="primary" href="#projects">View My Work</Button>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-4">About Me</h2>
          <Row className="align-items-center">
            <Col md={4} className="mb-3">
              <img src="https://via.placeholder.com/250" alt="Profile" className="img-fluid rounded-circle" />
            </Col>
            <Col md={8}>
              <p>Hello! I'm John, a web developer specializing in building exceptional digital experiences using React JS and JavaScript. I love crafting beautiful and responsive user interfaces.</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-5">
        <Container>
          <h2 className="text-center mb-4">Projects</h2>
          <Row>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Project One</Card.Title>
                  <Card.Text>Short description of the project.</Card.Text>
                  <Button variant="primary" href="#">View</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Project Two</Card.Title>
                  <Card.Text>Short description of the project.</Card.Text>
                  <Button variant="primary" href="#">View</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-3">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Project Three</Card.Title>
                  <Card.Text>Short description of the project.</Card.Text>
                  <Button variant="primary" href="#">View</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-4">Contact Me</h2>
          <Row className="justify-content-center">
            <Col md={6}>
              <Form>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Your message" />
                </Form.Group>
                <Button variant="primary" type="submit">Send</Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-3 bg-dark text-light text-center">
        <Container>
          <small>&copy; 2025 John Doe. All rights reserved.</small>
        </Container>
      </footer>
    </div>
  );
}

export default App;
