import './SwiperButtons.css';
import { useSwiper } from 'swiper/react';
import { GrNext, GrPrevious } from 'react-icons/gr';
function SwiperButtons() { const swiper = useSwiper(); return <div className="swiperBtns"><button type="button" aria-label="مورد قبلی" onClick={() => swiper.slidePrev()}><GrNext aria-hidden="true" /></button><button type="button" aria-label="مورد بعدی" onClick={() => swiper.slideNext()}><GrPrevious aria-hidden="true" /></button></div>; }
export default SwiperButtons;
