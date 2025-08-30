import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay'; 
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';

export default function BrandSlider({ data }) {
  return (
    <Swiper
      spaceBetween={60}
      effect={'fade'}
      fadeEffect={{ crossFade: true }} 
      speed={1000} 
      autoplay={{
        delay: 3000, // 3 seconds delay 
        disableOnInteraction: false, 
      }}
      modules={[EffectFade, Navigation, Pagination, Autoplay]}
      className="bg-inherit"
    >
      {data && data.map((slide, i) => (
        <SwiperSlide key={slide.id}>
          <div
            className=" w-32 h-32 flex justify-center items-center"
            key={slide.id}
          >
            <img
              src={slide.image}
              alt="hero-banner"
              className="w-full fade-image"
              key={slide.id}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain', 
                transition: 'opacity 1s ease-in-out', 
              }}
              loading='lazy'
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
