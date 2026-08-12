import { Col, Container, Row } from 'react-bootstrap';
import './Hero.css';
import heroImage from '../../assets/images/hero.svg';
import HeroBox from '../heroBox/HeroBox';
import { FaUserAlt, FaCode } from 'react-icons/fa';
import { MdArticle } from 'react-icons/md';
import { ImBooks } from 'react-icons/im';
import { BsArrowLeft } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function Hero() {
  useEffect(() => { AOS.init({ once: true, duration: 450, disable: 'mobile' }); }, []);
  return (
    <>
      <div className="heroContainer">
        <Container>
          <Row className="align-items-center g-5">
            <Col xs={12} md={6} data-aos="fade-left"><img src={heroImage} className="heroImg img-fluid" alt="یادگیری برنامه‌نویسی و ساخت محصول دیجیتال" /></Col>
            <Col xs={12} md={6} data-aos="fade-right">
              <p className="eyebrow">یادگیری با مسیر روشن</p>
              <h1 className="heroTitle">با مهارت‌های واقعی، آینده‌ات را کدنویسی کن</h1>
              <p className="heroDescription">دوره‌های پروژه‌محور و مقاله‌های کاربردی برای ساختن مهارت‌هایی که در دنیای واقعی به کار می‌آیند.</p>
              <Row className="justify-content-center row-cols-2 gy-3 mb-4">
                <Col><HeroBox title="دانشجو" count={3500}><FaUserAlt aria-hidden="true" /></HeroBox></Col>
                <Col><HeroBox title="مقاله" count={690}><MdArticle aria-hidden="true" /></HeroBox></Col>
                <Col><HeroBox title="دوره" count={19}><ImBooks aria-hidden="true" /></HeroBox></Col>
                <Col><HeroBox title="پروژه موفق" count={15}><FaCode aria-hidden="true" /></HeroBox></Col>
              </Row>
              <Link className="heroCta" to="/courses"><span>شروع یادگیری</span><BsArrowLeft aria-hidden="true" /></Link>
            </Col>
          </Row>
        </Container>
      </div>
      <svg className="section-wave" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 180" aria-hidden="true"><path fill="#e8faf7" d="M0,64L80,74.7C160,85,320,107,480,96C640,85,800,43,960,37.3C1120,32,1280,64,1360,80L1440,96L1440,0L0,0Z" /></svg>
    </>
  );
}
export default Hero;
