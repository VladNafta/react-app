import { Container, Nav, Navbar } from "react-bootstrap";

const Navigation = () => {
  return (
    <Navbar className="navbar-custom" expand="lg" variant="dark">
      <Container>
        <Navbar.Brand href="#home">Мій додаток</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className="nav-custom-link" href="#home">
              Головна
            </Nav.Link>
            <Nav.Link className="nav-custom-link" href="#about">
              Про нас
            </Nav.Link>
            <Nav.Link className="nav-custom-link" href="#contact">
              Контакти
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
