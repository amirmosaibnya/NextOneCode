import { useEffect, useState } from 'react';
import MyNavbar from '../../components/navbar/MyNavbar';
import './Articles.css';
import Footer from '../../components/footer/Footer';
import axios from 'axios';
import { Col, Container, Row, Form, Alert, Spinner } from 'react-bootstrap';
import ArticleItem from '../../components/article/ArticleItem';
import { FaSort, FaSearch } from 'react-icons/fa';

function Articles() {
  const [articles, setArticles] = useState([]); const [sortType, setSortType] = useState('earliest'); const [searchKey, setSearchKey] = useState(''); const [loading, setLoading] = useState(true); const [error, setError] = useState(false);
  const getArticles = (params = '') => { setLoading(true); setError(false); axios.get(`http://localhost/react/react/api/articles/${params}`).then(r => setArticles(r.data.data || [])).catch(() => setError(true)).finally(() => setLoading(false)); };
  useEffect(() => { const map = { earliest: ['desc','id'], latest: ['asc','id'], longest: ['desc','readingTime'], shortest: ['asc','readingTime'] }; const [order, column] = map[sortType]; getArticles(`?order=${order}&column=${column}`); }, [sortType]);
  const search = (e) => { e.preventDefault(); getArticles(`?search=${encodeURIComponent(searchKey)}&column=title`); };
  return <><MyNavbar /><main id="main-content" className="page-main"><Container><div className="pageIntro"><p className="sectionKicker">کتابخانه‌ی نکست وان کد</p><h1>مقالات کاربردی برای مسیر حرفه‌ای شما</h1><p>از تجربه‌های واقعی تیم ما یاد بگیرید و هر روز یک قدم جلوتر بروید.</p><Form className="searchBoxContainer" onSubmit={search}><Form.Label className="visually-hidden" htmlFor="article-search">جست‌وجوی مقاله</Form.Label><Form.Control id="article-search" className="searchInput" value={searchKey} onChange={e => setSearchKey(e.target.value)} placeholder="عنوان یا موضوع مقاله را جست‌وجو کنید" /><button className="searchButton" type="submit"><FaSearch aria-hidden="true" /> جست‌وجو</button></Form></div><Row className="g-4"><Col xs={12} lg={3}><aside className="filterPanel"><h2><FaSort aria-hidden="true" /> مرتب‌سازی</h2><Form>{[['earliest','جدیدترین'],['latest','قدیمی‌ترین'],['longest','طولانی‌ترین'],['shortest','کوتاه‌ترین']].map(([id,label]) => <Form.Check key={id} type="radio" id={id} name="sort" label={label} checked={sortType === id} onChange={() => setSortType(id)} />)}</Form></aside></Col><Col xs={12} lg={9}>{loading && <div className="loadingState"><Spinner animation="border" /> در حال بارگذاری مقاله‌ها...</div>}{error && <Alert variant="danger">دریافت مقاله‌ها ناموفق بود.</Alert>}{!loading && !error && (articles.length ? <Row className="row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">{articles.map(a => <Col key={a.id}><ArticleItem {...a} /></Col>)}</Row> : <div className="emptyState">مقاله‌ای با این مشخصات پیدا نشد.</div>)}</Col></Row></Container></main><Footer /></>;
}
export default Articles;
