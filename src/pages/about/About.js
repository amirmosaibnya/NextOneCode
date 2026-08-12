import { Col, Container, Row } from 'react-bootstrap';
import { FiBookOpen, FiTarget, FiUsers } from 'react-icons/fi';
import MyNavbar from '../../components/navbar/MyNavbar';
import Footer from '../../components/footer/Footer';
import './About.css';
function About() { return <><MyNavbar /><main id="main-content" className="page-main"><Container><section className="aboutHero"><p className="sectionKicker">درباره نکست وان کد</p><h1>یادگیری عمیق، ساده و قابل استفاده</h1><p>ما محتوای آموزشی را طوری طراحی می‌کنیم که از اولین مفهوم تا ساخت یک پروژه واقعی، مسیر شما روشن و قابل پیگیری باشد.</p></section><Row className="g-4 aboutValues"><Col md={4}><article><FiTarget /><h2>مسیر روشن</h2><p>هر دوره با یک هدف مشخص شروع می‌شود و با خروجی قابل ارائه پایان می‌گیرد.</p></article></Col><Col md={4}><article><FiBookOpen /><h2>محتوای کاربردی</h2><p>مطالب بر اساس نیازهای واقعی بازار و تجربه ساخت محصول انتخاب می‌شوند.</p></article></Col><Col md={4}><article><FiUsers /><h2>یادگیری جمعی</h2><p>پیشرفت پایدار با بازخورد، تمرین و همراهی دیگران سریع‌تر اتفاق می‌افتد.</p></article></Col></Row></Container></main><Footer /></>; }
export default About;
