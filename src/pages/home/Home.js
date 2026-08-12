import axios from 'axios';
import { useEffect, useState } from 'react';
import { Container, Alert, Spinner } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import ArticleItem from '../../components/article/ArticleItem';
import CourseItem from '../../components/course/CourseItem';
import Footer from '../../components/footer/Footer';
import MyNavbar from '../../components/navbar/MyNavbar';
import Hero from '../../components/hero/Hero';
import SwiperButtons from '../../components/swiperButtons/SwiperButtons';
import './Home.css';

function Home() {
  const [articles, setArticles] = useState([]); const [courses, setCourses] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(false);
  useEffect(() => { Promise.all([axios.get('http://localhost/react/react/api/articles/?page=1&limit=6'), axios.get('http://localhost/react/react/api/courses/?page=1&limit=6')]).then(([a, c]) => { setArticles(a.data.data || []); setCourses(c.data.data || []); }).catch(() => setError(true)).finally(() => setLoading(false)); }, []);
  const slider = (title, items, Item, key) => <section className="homeSection" aria-labelledby={`${key}-title`}>{items.length ? <Swiper className="customSwiperStyle" spaceBetween={18} autoplay={{ delay: 3200, disableOnInteraction: false }} modules={[Autoplay]} breakpoints={{ 1200: { slidesPerView: 4 }, 992: { slidesPerView: 3 }, 768: { slidesPerView: 2 }, 0: { slidesPerView: 1 } }}><div slot="container-start" className="sectionHeading"><div><p className="sectionKicker">منتخب برای شما</p><h2 id={`${key}-title`} className="sectionTitle">{title}</h2></div><SwiperButtons /></div>{items.map((item) => <SwiperSlide key={item.id}><Item {...item} /></SwiperSlide>)}</Swiper> : <><div className="sectionHeading"><div><p className="sectionKicker">منتخب برای شما</p><h2 id={`${key}-title`} className="sectionTitle">{title}</h2></div></div><div className="emptyState">هنوز محتوایی برای نمایش وجود ندارد.</div></>}</section>;
  return <><MyNavbar /><main id="main-content" className="page-main"><Hero /><Container>{loading && <div className="loadingState"><Spinner animation="border" role="status" /><span>در حال دریافت جدیدترین محتوا...</span></div>}{error && <Alert variant="danger" className="mt-4">ارتباط با سرویس محتوا برقرار نشد. لطفاً دوباره تلاش کنید.</Alert>}{!loading && !error && <>{slider('جدیدترین دوره‌ها', courses, CourseItem, 'courses')} {slider('تازه‌ترین مقاله‌ها', articles, ArticleItem, 'articles')}</>}</Container></main><Footer /></>;
}
export default Home;
