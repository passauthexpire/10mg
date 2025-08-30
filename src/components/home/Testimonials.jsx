import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';

export default function TestimonialSlider({Card, data }) {
  return (
    <Swiper
      spaceBetween={30}
      effect={'fade'}
      fadeEffect={{ crossFade: true }} 
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      modules={[EffectFade, Navigation, Pagination, Autoplay]}
      className="w-[380px] md:w-[735px] lg:w-[822px] py-5 px-5 my-16"
    >
      {data && data.map((slide, i) => (
        <SwiperSlide key={i}>
          <Card {...slide} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
