import './Courses.css';
import { useEffect, useState } from 'react';
import MyNavbar from '../../components/navbar/MyNavbar';
import Footer from '../../components/footer/Footer';
import axios from 'axios';
import { Col, Container, Row, Form, Alert, Spinner } from 'react-bootstrap';
import { FaSort, FaFilter, FaSearch } from 'react-icons/fa';
import { MdCategory } from 'react-icons/md';
import CourseItem from '../../components/course/CourseItem';

function Courses() {
  const [courses, setCourses] = useState([]); const [sortType, setSortType] = useState('earliest'); const [searchKey, setSearchKey] = useState(''); const [category, setCategory] = useState(''); const [courseState, setCourseState] = useState(''); const [loading, setLoading] = useState(true); const [error, setError] = useState(false);
  const getCourses = (params = '') => { setLoading(true); setError(false); axios.get(`http://localhost/react/react/api/courses/${params}`).then(r => setCourses(r.data.data || [])).catch(() => setError(true)).finally(() => setLoading(false)); };
  useEffect(() => { const map = { earliest: ['desc','id'], latest: ['asc','id'], expensivest: ['desc','mainPrice'], cheapest: ['asc','mainPrice'] }; const [order,column] = map[sortType]; getCourses(`?order=${order}&column=${column}`); }, [sortType]);
  useEffect(() => { if (category) getCourses(`?category=${encodeURIComponent(category === 'frontend' ? 'فرانت اند' : 'بک اند')}`); }, [category]);
  useEffect(() => { if (courseState) getCourses(`?state=${courseState}`); }, [courseState]);
  const search = (e) => { e.preventDefault(); getCourses(`?search=${encodeURIComponent(searchKey)}&column=title`); };
  return <><MyNavbar /><main id="main-content" className="page-main"><Container><div className="pageIntro"><p className="sectionKicker">مسیرهای یادگیری</p><h1>دوره‌ای برای قدم بعدی شما</h1><p>بر اساس هدف، سطح و زمان خودتان انتخاب کنید و با پروژه‌های واقعی جلو بروید.</p><Form className="searchBoxContainer" onSubmit={search}><Form.Label className="visually-hidden" htmlFor="course-search">جست‌وجوی دوره</Form.Label><Form.Control id="course-search" className="searchInput" value={searchKey} onChange={e => setSearchKey(e.target.value)} placeholder="نام یا موضوع دوره را جست‌وجو کنید" /><button className="searchButton" type="submit"><FaSearch aria-hidden="true" /> جست‌وجو</button></Form></div><Row className="g-4"><Col xs={12} lg={3}><aside className="filtersStack"><div className="filterPanel"><h2><FaSort /> مرتب‌سازی</h2><Form>{[['earliest','جدیدترین'],['latest','قدیمی‌ترین'],['expensivest','گران‌ترین'],['cheapest','ارزان‌ترین']].map(([id,label]) => <Form.Check key={id} type="radio" id={`course-${id}`} name="sort" label={label} checked={sortType === id} onChange={() => setSortType(id)} />)}</Form></div><div className="filterPanel"><h2><MdCategory /> دسته‌بندی</h2><Form.Select aria-label="دسته‌بندی دوره" value={category} onChange={e => setCategory(e.target.value)}><option value="">همه دسته‌ها</option><option value="frontend">فرانت‌اند</option><option value="backend">بک‌اند</option></Form.Select></div><div className="filterPanel"><h2><FaFilter /> وضعیت دوره</h2><Form.Select aria-label="وضعیت دوره" value={courseState} onChange={e => setCourseState(e.target.value)}><option value="">همه وضعیت‌ها</option><option value="completed">تکمیل‌شده</option><option value="presell">پیش‌فروش</option><option value="recording">در حال ضبط</option></Form.Select></div></aside></Col><Col xs={12} lg={9}>{loading && <div className="loadingState"><Spinner animation="border" /> در حال بارگذاری دوره‌ها...</div>}{error && <Alert variant="danger">دریافت دوره‌ها ناموفق بود.</Alert>}{!loading && !error && (courses.length ? <Row className="row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">{courses.map(c => <Col key={c.id}><CourseItem {...c} /></Col>)}</Row> : <div className="emptyState">دوره‌ای با این مشخصات پیدا نشد.</div>)}</Col></Row></Container></main><Footer /></>;
}
export default Courses;
