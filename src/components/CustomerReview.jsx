import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Helmet } from 'react-helmet-async';

// Optional: You can add your own styles or adjust padding


const CustomerReview = () => {
  const reviews = [
    {
      name: "Ayesha R.",
      feedback: "The app is super easy to use. I can pay all my bills in seconds!",
    },
    {
      name: "Tanvir H.",
      feedback: "Customer support is top-notch. Resolved my issue within minutes.",
    },
    {
      name: "Shafique K.",
      feedback: "Love the convenience of online transfers and card management.",
    },
    {
      name: "Nusrat F.",
      feedback: "The digital banking interface is sleek and easy to navigate.",
    },
    {
      name: "Rafsan J.",
      feedback: "Super secure and reliable service. I trust this bank fully.",
    },
  ];

  return (
    <>
    <Helmet>
      <title>Review</title>
    </Helmet>
      <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Customer Feedback</h2>
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination]}
          className="mySwiper"
        >
          {reviews.map((item, i) => (
            <SwiperSlide key={i} className="w-[300px]">
              <div className="bg-white p-6 rounded-xl shadow text-left h-full flex flex-col justify-between">
                <p className="text-gray-700 mb-4 italic text-base">“{item.feedback}”</p>
                <p className="font-semibold text-gray-800 text-sm">– {item.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
    </>
  
  );
};

export default CustomerReview;
