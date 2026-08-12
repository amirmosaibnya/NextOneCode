import MyNavbar from '../../components/navbar/MyNavbar';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import './AddArticle.css';
import axios from 'axios';
import { useState } from 'react';
import Swal from 'sweetalert2';
import Footer from '../../components/footer/Footer';

const initialData = { title: '', description: '', image: '', writter: '', category: '', readingTime: '' };
function AddArticle() {
  const [formData, setFormData] = useState(initialData); const [submitting, setSubmitting] = useState(false);
  const formHandler = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const addArticleHandler = async e => { e.preventDefault(); setSubmitting(true); try { await axios.post('http://localhost/react/react/api/articles/', formData); await Swal.fire({ title: 'مقاله با موفقیت ساخته شد', icon: 'success', timer: 1800, showConfirmButton: false }); setFormData(initialData); } catch { Swal.fire({ title: 'ساخت مقاله ناموفق بود', text: 'اتصال را بررسی کنید و دوباره تلاش کنید.', icon: 'error' }); } finally { setSubmitting(false); } };
  return <><MyNavbar /><main id="main-content" className="page-main"><Container><div className="formPage"><div className="formIntro"><p className="sectionKicker">انتشار محتوا</p><h1>یک مقاله تازه بنویسید</h1><p>اطلاعات اصلی مقاله را کامل کنید. همه فیلدهای ستاره‌دار الزامی هستند.</p></div><Form className="articleForm" onSubmit={addArticleHandler}><Form.Group><Form.Label>عنوان مقاله *</Form.Label><Form.Control required value={formData.title} name="title" onChange={formHandler} type="text" placeholder="مثلاً راهنمای شروع React" /></Form.Group><Form.Group><Form.Label>توضیح کوتاه *</Form.Label><Form.Control required as="textarea" rows={3} value={formData.description} name="description" onChange={formHandler} placeholder="خلاصه‌ای روشن از محتوای مقاله" /></Form.Group><div className="formGrid"><Form.Group><Form.Label>نام نویسنده *</Form.Label><Form.Control required value={formData.writter} name="writter" onChange={formHandler} /></Form.Group><Form.Group><Form.Label>موضوع *</Form.Label><Form.Control required value={formData.category} name="category" onChange={formHandler} /></Form.Group><Form.Group><Form.Label>آدرس تصویر *</Form.Label><Form.Control required value={formData.image} name="image" onChange={formHandler} type="url" placeholder="https://..." /></Form.Group><Form.Group><Form.Label>زمان مطالعه (دقیقه) *</Form.Label><Form.Control required min="1" value={formData.readingTime} name="readingTime" onChange={formHandler} type="number" /></Form.Group></div><Button className="primaryAction" disabled={submitting} type="submit">{submitting ? 'در حال انتشار...' : 'انتشار مقاله'}</Button></Form></div></Container></main><Footer /></>;
}
export default AddArticle;
