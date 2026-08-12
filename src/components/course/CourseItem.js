import './CourseItem.css';
import { FaUsers, FaArrowLeft } from 'react-icons/fa';
import { GiTeacher } from 'react-icons/gi';
import { BiDollar } from 'react-icons/bi';
import { Link } from 'react-router-dom';

function CourseItem({ id, image, studentCount, title, description, teacher, mainPrice }) {
  return <article className="courseCardWrapper">
    <div className="courseCardImage"><img className="courseImage" src={image} alt={title || 'تصویر دوره'} loading="lazy" /><span className="courseStudents"><FaUsers aria-hidden="true" /> {studentCount || 0} دانشجو</span></div>
    <div className="courseCardContent"><p className="cardEyebrow">مسیر یادگیری</p><h3 className="courseName">{title || 'دوره برنامه‌نویسی'}</h3><p className="courseDescription">{description || 'یادگیری گام‌به‌گام با تمرکز بر ساخت پروژه‌های واقعی.'}</p></div>
    <div className="courseCardTeacher"><GiTeacher aria-hidden="true" /><span>مدرس: {teacher || 'تیم نکست وان کد'}</span></div>
    <div className="courseCardFooter"><Link to={`/course/${id}`} className="courseButton">مشاهده دوره <FaArrowLeft aria-hidden="true" /></Link><span className="coursePrice"><BiDollar aria-hidden="true" /> {mainPrice || 'رایگان'}</span></div>
  </article>;
}
export default CourseItem;
