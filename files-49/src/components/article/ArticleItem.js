import { BiTimeFive } from 'react-icons/bi';
import { TiArrowLeftThick } from 'react-icons/ti';
import { Link } from 'react-router-dom';
import './ArticleItem.css';
function ArticleItem({ image, title, description, writter, readingTime, id }) {
  return <article className="articleCard"><img className="articleCardImage" src={image} alt={title || 'تصویر مقاله'} loading="lazy" /><div className="articleCardBody"><p className="cardEyebrow">مقاله آموزشی</p><h3>{title || 'یادداشت برنامه‌نویسی'}</h3><p className="articleExcerpt">{description || 'نکته‌ها و تجربه‌های کاربردی برای بهتر ساختن محصولات دیجیتال.'}</p><Link className="read-more" to={`/article/${id}`}><span>ادامه مقاله</span><TiArrowLeftThick aria-hidden="true" /></Link></div><div className="articleCardFooter"><span>نویسنده: {writter || 'تیم محتوا'}</span><span><BiTimeFive aria-hidden="true" /> {readingTime || 5} دقیقه</span></div></article>;
}
export default ArticleItem;
