import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './slider.css'
import slider1 from '../../assets/slider-1jpg.jpg'
import slider2 from '../../assets/slider-2.jpg'
import slider3 from '../../assets/slider-3.jpg'
import slider4 from '../../assets/slider.4.jpg'

// import required modules
import { Autoplay,  Navigation, Pagination } from 'swiper/modules';
const Slider = () => {
    return (
       <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide><img src={slider1} alt="" /></SwiperSlide>
        <SwiperSlide><img src={slider2} alt="" /></SwiperSlide>
        <SwiperSlide><img src={slider3} alt="" /></SwiperSlide>
        <SwiperSlide><img src={slider4} alt="" /></SwiperSlide>

      </Swiper>
    </>
    );
};

export default Slider;