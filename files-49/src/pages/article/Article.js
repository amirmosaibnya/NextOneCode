import axios from 'axios';
import { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import MyNavbar from '../../components/navbar/MyNavbar';
import { BsPencilSquare } from 'react-icons/bs';
import { BiTimeFive, BiCategoryAlt } from 'react-icons/bi';
import { MdDelete, MdOutlineEditCalendar } from 'react-icons/md';
import './Article.css';
import Swal from 'sweetalert2';
import Footer from '../../components/footer/Footer';

function Article() {
  const [articleData, setArticleData] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(false); const { articleId } = useParams(); const navigate = useNavigate();
  useEffect(() => { axios.get(`http://localhost/react/react/api/articles/?id=${articleId}`).then(r => setArticleData(r.data.data[0] || null)).catch(() => setError(true)).finally(() => setLoading(false)); }, [articleId]);
  const deleteArticleHandler = async () => { const result = await Swal.fire({ title: 'این مقاله حذف شود؟', text: 'این عملیات قابل بازگشت نیست.', icon: 'warning', showCancelButton: true, confirmButtonColor: '#b42318', cancelButtonColor: '#5b6b73', confirmButtonText: 'حذف مقاله', cancelButtonText: 'انصراف' }); if (result.isConfirmed) { try { await axios.delete(`http://localhost/react/react/api/articles/?id=${articleId}`); await Swal.fire({ title: 'مقاله حذف شد', icon: 'success', timer: 1400, showConfirmButton: false }); navigate('/articles'); } catch { Swal.fire({ title: 'حذف مقاله ناموفق بود', icon: 'error' }); } } };
  const bodyText = articleData?.content || articleData?.description || 'محتوای این مقاله هنوز تکمیل نشده است.';
  return <><MyNavbar /><main id="main-content" className="page-main"><Container>{loading && <div className="loadingState articleLoading"><Spinner animation="border" /> در حال دریافت مقاله...</div>}{error && <Alert variant="danger" className="mt-5">دریافت مقاله ناموفق بود.</Alert>}{!loading && !error && !articleData && <div className="emptyState articleLoading">مقاله مورد نظر پیدا نشد.</div>}{articleData && <Row className="articleLayout g-5"><Col lg={4}><aside className="articleMetaCard"><img src={articleData.image} alt={articleData.title} /><h2>{articleData.title}</h2><div className="articleFacts"><p><BsPencilSquare /><span>نویسنده</span><b>{articleData.writter}</b></p><p><BiTimeFive /><span>زمان مطالعه</span><b>{articleData.readingTime} دقیقه</b></p><p><BiCategoryAlt /><span>دسته‌بندی</span><b>{articleData.category}</b></p></div><div className="articleActions"><Button onClick={deleteArticleHandler} variant="outline-danger"><MdDelete /> حذف</Button><Button as={Link} to={`/edit-article/${articleId}`} variant="outline-primary"><MdOutlineEditCalendar /> ویرایش</Button></div></aside></Col><Col lg={8}><article className="articleContent"><p className="sectionKicker">مقاله آموزشی</p><h1>{articleData.title}</h1><p className="articleLead">{articleData.description}</p><div className="articleBody"><p>{bodyText}</p><h2>چطور از این مطلب استفاده کنیم؟</h2><p>نکته‌های اصلی را مرحله‌به‌مرحله اجرا کنید، نتیجه را در یک پروژه کوچک بسنجید و سپس سراغ بخش بعدی بروید. یادگیری زمانی ماندگار می‌شود که با تمرین همراه باشد.</p></div></article></Col></Row>}</Container></main><Footer /></>;
}
export default Article;
