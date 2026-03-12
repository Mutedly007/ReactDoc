import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavigationBar() {
  return (
    <Navbar>
      <Container>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/home">Home |</Nav.Link>
          <Nav.Link as={Link} to="/question/add">Manage questions |</Nav.Link>
          <Nav.Link as={Link} to="/quizz">Take a quiz</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;