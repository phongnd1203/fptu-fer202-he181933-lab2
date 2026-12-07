import { Navbar, Nav, Container, Badge } from "react-bootstrap";

export const Header = ({ ticketCount }) => (
  <Navbar bg="dark" variant="dark" expand="md" sticky="top">
    <Container>
      <Navbar.Brand href="#home" className="fw-bold">
        <span aria-hidden="true">🎬</span> PHONG CINEMA
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        <Nav className="ms-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#now-showing">Now Showing</Nav.Link>
          <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
          <Nav.Link href="#my-tickets">
            My Tickets{" "}
            <Badge bg="danger" pill aria-label={`${ticketCount} tickets`}>
              {ticketCount}
            </Badge>
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);
