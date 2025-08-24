import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import slider1 from "../../assets/slider-1jpg.jpg";
import slider2 from "../../assets/slider-2.jpg";
import slider3 from "../../assets/slider-3.jpg";
import slider4 from "../../assets/slider.4.jpg";

import { Autoplay, Pagination, Navigation } from "swiper/modules";

const Slider = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 2400,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="absolute top-0 left-0 w-full h-full"
      >
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slider1})` }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center "
            style={{ backgroundImage: `url(${slider2})` }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slider3})` }}
          />
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slider4})` }}
          />
        </SwiperSlide>
      </Swiper>

      <div className="absolute inset-0 bg-black/50 z-10"></div>

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">

        <div data-aos='fade-right' data-aos-offset="400"  data-aos-delay="80">
          <h1 className="text-5xl font-bold  text-white drop-shadow-lg">
            Welcome to<span className="text-[#00B3F3]">Dream </span>
                <span className="text-[#F9B233]">Home</span>
          </h1>
        </div>

       <div data-aos='fade-left' data-aos-offset="400"  data-aos-delay="80" >
         <p className="text-2xl text-white mt-4 drop-shadow-md">
          Find Your <span className="text-[#00B3F3]">Dream </span>
                <span className="text-[#F9B233]">Home</span> Today
        </p>
       </div>
      </div>
    </div>
  );
};

export default Slider;
