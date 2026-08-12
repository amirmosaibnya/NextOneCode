import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';
function Footer() {
  return <>
    <svg className="footer-wave" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 150" aria-hidden="true"><path fill="#12313a" d="M0,64L80,74.7C160,85,320,107,480,96C640,85,800,43,960,37.3C1120,32,1280,64,1360,80L1440,96L1440,150L0,150Z" /></svg>
    <footer><Container><Row className="gy-4">
      <Col md={5}><h2 className="lalezar footer-title">نکست وان کد</h2><p>یادگیری برنامه‌نویسی با دوره‌های پروژه‌محور، مقاله‌های دقیق و همراهی یک جامعه‌ی رو به رشد.</p></Col>
      <Col md={3}><h3>دسترسی سریع</h3><p><a href="/courses">دوره‌ها</a></p><p><a href="/articles">مقالات</a></p></Col>
      <Col md={4}><h3>همراه ما بمانید</h3><p>برای شروع، یک مسیر یادگیری را انتخاب کنید و قدم اول را بردارید.</p></Col>
    </Row></Container></footer>
  </>;
}
export default Footer;
