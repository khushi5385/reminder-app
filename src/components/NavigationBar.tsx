import React from 'react';
import { Navbar, Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks } from '@fortawesome/free-solid-svg-icons';
import './NavigationBar.css';

interface NavigationBarProps {
  title: string;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ title }) => {
  return (
    <Navbar className="app-navbar" fixed="top" expand="lg">
      <Container fluid>
        <Navbar.Brand className="navbar-brand-custom">
          <FontAwesomeIcon icon={faTasks} className="navbar-icon" /> {title}
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;