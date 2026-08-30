import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FiPlay, FiChevronLeft, FiChevronRight, FiChevronRight as FiArrowRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';

const exclusiveVideosData = [
  {
    id: 1,
    title: 'Lamb (2021) Trailer',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'The Suicide Squad : John Cena Interview',
    poster: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Will there be a new era of horror?',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1000&auto=format&fit=crop',
  },
];

const ExclusiveVideos = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 bg-white text-black font-sans relative">
      {/* Заголовок и See More */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          Exclusive Videos
        </h2>
        <a
          href="#see-more"
          className="flex items-center space-x-2 text-sm font-semibold text-[#BE123C] hover:opacity-80 transition-opacity"
        >
          <span>See more</span>
          <FiArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Слайдер */}
      <div className="relative group">
        {/* Стрелка Влево */}
        <button className="video-prev absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronLeft className="w-8 h-8" />
        </button>

        {/* Стрелка Вправо */}
        <button className="video-next absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronRight className="w-8 h-8" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: '.video-prev',
            nextEl: '.video-next',
          }}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {exclusiveVideosData.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="flex flex-col group/card cursor-pointer">
                {/* Превью ролика 16:9 с кнопкой Play */}
                <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-3 bg-gray-900">
                  <img
                    src={video.poster}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105 opacity-80"
                  />

                  {/* Кнопка Play по центру */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-white/80 bg-black/20 backdrop-blur-sm flex items-center justify-center group-hover/card:scale-110 group-hover/card:bg-black/40 transition-all duration-200">
                      <FiPlay className="w-5 h-5 text-white ml-0.5 fill-white" />
                    </div>
                  </div>
                </div>

                {/* Название */}
                <h3 className="text-base font-bold text-gray-900 line-clamp-1 group-hover/card:text-[#BE123C] transition-colors">
                  {video.title}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ExclusiveVideos;