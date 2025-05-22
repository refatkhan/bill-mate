import { Link } from "react-router";
import { Swiper, SwiperSlide } from 'swiper/react';


// import swiper styles 
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// modules 
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const UserCard = ({ items = [] }) => {
  return (
    <div className="w-11/12 mx-auto">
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
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      {(Array.isArray(items) ? items : []).map((item) => (
        <SwiperSlide key={item.id}>
          <Link
            to={`/details/${item.id}`}
            className="group bg-white rounded-xl shadow-lg p-8 flex flex-col items-center hover:scale-105 hover:shadow-2xl transition-transform border border-gray-100 cursor-pointer"
          >
            <img
              src={item.image}
              alt="Alternative text"
              className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-purple-200 group-hover:border-purple-400 transition-all"
            />
            <h3 className="text-xl font-semibold mb-1 text-purple-800 group-hover:text-purple-600 transition-colors">
              {item.title}
            </h3>
  
            <p className="text-gray-600 text-center text-sm">{item.description}</p>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
    </div>
  );
};

export default UserCard;
