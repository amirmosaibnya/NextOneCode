import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MyNavbar from '../../components/navbar/MyNavbar';
import { Form, Button, Container, Spinner, Alert } from 'react-bootstrap';
import Swal from 'sweetalert2';
import Footer from '../../components/footer/Footer';
import '../addArticle/AddArticle.css';

const emptyArticle = { title: '', description: '', image: '', writter: '', category: '', readingTime: '' };
function EditArticle() {
  const [articleData, setArticleData] = useState(emptyArticle); const [loading, setLoading] = useState(true); const [submitting, setSubmitting] = useState(false); const [error, setError] = useState(false); const { articleId } = useParams();
  useEffect(() => { axios.get(`http://localhost/react/react/api/articles/?id=${articleId}`).then(r => setArticleData({ ...emptyArticle, ...(r.data.data[0] || {}) })).catch(() => setError(true)).finally(() => setLoading(false)); }, [articleId]);
  const formHandler = e => setArticleData({ ...articleData, [e.target.name]: e.target.value });
  const editArticleHandler = async e => { e.preventDefault(); setSubmitting(true); try { await axios.put(`http://localhost/react/react/api/articles/?id=${articleId}`, articleData); Swal.fire({ title: 'تغییرات مقاله ذخیره شد', icon: 'success', timer: 1800, showConfirmButton: false }); } catch { Swal.fire({ title: 'ذخیره تغییرات ناموفق بود', text: 'لطفاً دوباره تلاش کنید.', icon: 'error' }); } finally { setSubmitting(false); } };
  return <><MyNavbar /><main id="main-content" className="page-main"><Container><div className="formPage"><div className="formIntro"><p className="sectionKicker">مدیریت محتوا</p><h1>ویرایش مقاله</h1><p>اطلاعات مقاله را بازبینی کنید و تغییرات را ذخیره کنید.</p></div>{loading && <div className="loadingState"><Spinner animation="border" /> در حال دریافت مقاله...</div>}{error && <Alert variant="danger">دریافت اطلاعات مقاله ناموفق بود.</Alert>}{!loading && !error && <Form className="articleForm" onSubmit={editArticleHandler}><Form.Group><Form.Label>عنوان مقاله *</Form.Label><Form.Control required value={articleData.title} name="title" onChange={formHandler} /></Form.Group><Form.Group><Form.Label>توضیح کوتاه *</Form.Label><Form.Control required as="textarea" rows={3} value={articleData.description} name="description" onChange={formHandler} /></Form.Group><div className="formGrid"><Form.Group><Form.Label>نام نویسنده *</Form.Label><Form.Control required value={articleData.writter} name="writter" onChange={formHandler} /></Form.Group><Form.Group><Form.Label>موضوع *</Form.Label><Form.Control required value={articleData.category} name="category" onChange={formHandler} /></Form.Group><Form.Group><Form.Label>آدرس تصویر *</Form.Label><Form.Control required value={articleData.image} name="image" onChange={formHandler} type="url" /></Form.Group><Form.Group><Form.Label>زمان مطالعه (دقیقه) *</Form.Label><Form.Control required min="1" value={articleData.readingTime} name="readingTime" onChange={formHandler} type="number" /></Form.Group></div><Button className="primaryAction" disabled={submitting} type="submit">{submitting ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</Button></Form>}</div></Container></main><Footer /></>;
}
export default EditArticle;
