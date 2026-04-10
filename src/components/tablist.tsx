import Nav from 'react-bootstrap/Nav';
import { NavLink } from 'react-router-dom';

function TabsExample() {
  return (
    <Nav variant="tabs" defaultActiveKey="/home">
      <Nav.Item>
        <Nav.Link as={NavLink} to="albums">Albums</Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="posts">Posts</Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={NavLink} to="liked">❤️ Liked Photos</Nav.Link>
      </Nav.Item>
    </Nav>
  );
}

export default TabsExample;