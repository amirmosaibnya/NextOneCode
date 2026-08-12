import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import { FiBookOpen, FiHome, FiInfo, FiLayers, FiPenTool } from 'react-icons/fi';
import './MyNavbar.css';

function MyNavbar() {
  const links = [
    { to: '/', label: 'خانه', icon: <FiHome aria-hidden="true" /> },
    { to: '/courses', label: 'دوره‌ها', icon: <FiLayers aria-hidden="true" /> },
    { to: '/articles', label: 'مقالات', icon: <FiBookOpen aria-hidden="true" /> },
    { to: '/add-article', label: 'نوشتن مقاله', icon: <FiPenTool aria-hidden="true" /> },
    { to: '/about', label: 'درباره ما', icon: <FiInfo aria-hidden="true" /> },
  ];
  return (
    <Navbar className="site-navbar" expand="md" sticky="top">
      <Container>
        <Navbar.Brand className="brand-mark" as={NavLink} to="/" aria-label="نکست وان کد، صفحه اصلی">
          <span className="brand-icon"><FiBookOpen aria-hidden="true" /></span>
          <span className="lalezar">نکست وان کد</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navigation" />
        <Navbar.Collapse id="main-navigation">
          <Nav className="justify-content-end flex-grow-1">
            {links.map((link) => (
              <Nav.Link as={NavLink} className="nav-link" to={link.to} end={link.to === '/'} key={link.to}>
                {link.icon}<span>{link.label}</span>
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
