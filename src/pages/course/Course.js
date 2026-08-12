import axios from 'axios';
import { useEffect, useState } from 'react';
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { FaArrowRight, FaUsers } from 'react-icons/fa';
import { GiTeacher } from 'react-icons/gi';
import { BiDollar } from 'react-icons/bi';
import MyNavbar from '../../components/navbar/MyNavbar';
import Footer from '../../components/footer/Footer';
import './Course.css';

function Course() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost/react/react/api/courses/?id=${courseId}`)
      .then((response) => setCourse(response.data.data?.[0] || null))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [courseId]);

  return <>
    <MyNavbar />
    <main id="main-content" className="page-main">
      <Container>
        {loading && <div className="loadingState courseLoading"><Spinner animation="border" /> در حال دریافت اطلاعات دوره...</div>}
        {error && <Alert variant="danger" className="courseLoading">دریافت اطلاعات دوره ناموفق بود.</Alert>}
        {!loading && !error && !course && <div className="emptyState courseLoading">دوره مورد نظر پیدا نشد.</div>}
        {course && <Row className="courseDetailLayout g-5">
          <Col lg={7}>
            <div className="courseDetailMedia"><img src={course.image} alt={course.title} /></div>
          </Col>
          <Col lg={5}>
            <div className="courseDetailContent">
              <p className="sectionKicker">مسیر یادگیری</p>
              <h1>{course.title}</h1>
              <p className="courseDetailLead">{course.description || 'با این دوره مهارت‌های کاربردی را مرحله‌به‌مرحله یاد بگیرید و در پروژه‌های واقعی به کار ببرید.'}</p>
              <div className="courseDetailFacts">
                <p><FaUsers aria-hidden="true" /><span>دانشجویان</span><b>{course.studentCount || 0}</b></p>
                <p><GiTeacher aria-hidden="true" /><span>مدرس</span><b>{course.teacher || 'تیم نکست وان کد'}</b></p>
                <p><BiDollar aria-hidden="true" /><span>هزینه دوره</span><b>{course.mainPrice || 'رایگان'}</b></p>
              </div>
              <button className="courseEnrollButton" type="button">ثبت‌نام در دوره <FaArrowRight aria-hidden="true" /></button>
              <Link className="backCourses" to="/courses">بازگشت به فهرست دوره‌ها</Link>
            </div>
          </Col>
        </Row>}
      </Container>
    </main>
    <Footer />
  </>;
}

export default Course;
