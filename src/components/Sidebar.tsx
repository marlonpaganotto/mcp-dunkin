import styled from "styled-components";
import { Home, Ticket, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Container = styled.div`
  width: 7rem;
  background-color: #ff7a00;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  color: white;
`;

const Logo = styled.h1`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const NavItem = styled.div`
  margin: 2rem 0;
  cursor: pointer;
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  color: inherit;         
  text-decoration: none;   

  svg {
    width: 28px;
    height: 28px;
  }

  &:hover {
    opacity: 0.8;
  }
`;


export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

return (
  <Container>
    <Logo>D</Logo>
    
    <NavItem as={Link} to="/dashboard">
      <Home />
    </NavItem>
    
    <NavItem as={Link} to="/coupons">
      <Ticket />
    </NavItem>
    
    <NavItem as={Link} to="/profile">
      <User />
    </NavItem>
    
    <NavItem onClick={handleLogout}>
      <LogOut />
    </NavItem>
  </Container>
);
}
