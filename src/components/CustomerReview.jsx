import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Helmet } from 'react-helmet-async';

const CustomerReview = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch('/reviews.json')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error('Failed to fetch reviews:', err));
  }, []);

  return (
    <>
      <Helmet>
        <title>Review</title>
      </Helmet>
      <section className="bg-[#fffcef] py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="relative text-center mb-16">
            <span className=" text-lg italic font-medium bg-white rounded-full shadow-md px-7 py-4 ">
              Customer
            </span>
            <h2 className=" mt-4 text-5xl md:text-6xl font-extrabold text-yellow-500 tracking-tight">FEEDBACK</h2>
          </div>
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
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination]}
            className="mySwiper"
          >
            {reviews.map((item) => (
              <SwiperSlide key={item.id} className="w-[320px]">
                <div className=" w-full border border-gray-300 rounded-xl pt-16 px-6 pb-8  shadow-md text-center">
                  <div className=" mx-auto w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">{item.name}</h3>
                    <p className="italic ">{item.feedback}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <p className="mt-8 text-sm text-gray-500">@reallygreatsite</p>
        </div>
      </section>
    </>
  );
};

export default CustomerReview;
