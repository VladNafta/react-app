import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background-color: #333;
  padding: 1rem;
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  gap: 2rem;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  margin: 0;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1.2rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #555;
  }

  &.active {
    background-color: #007bff;
  }
`;

function Navigation() {
  return (
    <Nav>
      <NavList>
        <NavItem>
          <NavLink to="/">Головна</NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/about">Про нас</NavLink>
        </NavItem>
      </NavList>
    </Nav>
  );
}

export default Navigation;
