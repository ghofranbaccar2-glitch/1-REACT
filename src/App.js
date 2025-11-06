import React from "react";
import { Navbar, Container, Nav, Card, Row, Col } from "react-bootstrap";

function App() {
  return (
    <>
      {/* React Fragment */}
      <div className="App">
        {/* 🔹 Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* 🔹 Heading */}
        <h1 className="text-center my-4">Welcome to My First React App </h1>

        {/* 🔹 Cards Section */}
        <Container>
          <Row>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                />
                <Card.Body>
                  <Card.Title>Learning React</Card.Title>
                  <Card.Text>
                    React is a powerful JavaScript library for building
                    interactive UIs with reusable components.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-4">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1581090700227-1e37b190418e"
                />
                <Card.Body>
                  <Card.Title>Using Bootstrap</Card.Title>
                  <Card.Text>
                    React-Bootstrap lets you use Bootstrap components easily in
                    your React projects.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="mb-4">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0"
                />
                <Card.Body>
                  <Card.Title>Building Projects</Card.Title>
                  <Card.Text>
                    Practicing by building projects is the best way to learn and
                    master React.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

        {/* 🔹 Footer */}
        <footer>
          <p> My React App  💙 React & Bootstrap</p>
        </footer>
      </div>
    </>
  );
}

export default App;
