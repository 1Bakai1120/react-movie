import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight, FiChevronRight as FiArrowRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';

const castData = [
  {
    id: 1,
    name: 'Keanu Reeves',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Ryan Reynolds',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Timothée Chalamet',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Chloë Grace Moretz',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
  },
];

const FeaturedCasts = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 bg-white text-black font-sans relative">
      {/* Заголовок и See More */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          Featured Casts
        </h2>
        <a
          href="#see-more"
          className="flex items-center space-x-2 text-sm font-semibold text-[#BE123C] hover:opacity-80 transition-opacity"
        >
          <span>See more</span>
          <FiArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Контейнер Слайдера */}
      <div className="relative group">
        {/* Кнопка Влево */}
        <button className="cast-prev absolute -left-6 top-[40%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronLeft className="w-8 h-8" />
        </button>

        {/* Кнопка Вправо */}
        <button className="cast-next absolute -right-6 top-[40%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronRight className="w-8 h-8" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: '.cast-prev',
            nextEl: '.cast-next',
          }}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="w-full"
        >
          {castData.map((actor) => (
            <SwiperSlide key={actor.id}>
              <div className="flex flex-col group/card cursor-pointer">
                {/* Фото актера */}
                <div className="relative w-full aspect-[3/4] overflow-hidden mb-3 bg-gray-100">
                  <img
                    src={actor.photo}
                    alt={actor.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />
                </div>

                {/* Имя актера */}
                <h3 className="text-base font-bold text-gray-900 group-hover/card:text-[#BE123C] transition-colors">
                  {actor.name}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default FeaturedCasts;