import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaPlay } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/pagination';

const movies = [
  {
    id: 1,
    title: 'John Wick 3 : Parabellum',
    imdbScore: '86.0 / 100',
    rottenScore: '97%',
    description:
      'John Wick is on the run after killing a member of the international assassins\' guild, and with a $14 million price tag on his head, he is the target of hit men and women everywhere.',
    bgImage:
      'https://cdn.kanobu.ru/articles/pics/tmp/images/2023/11/9/170c4bfc-c2f8-4902-8eda-d686f731fe87.jpg',
  },
  {
    id: 2,
    title: 'The Batman',
    imdbScore: '79.0 / 100',
    rottenScore: '85%',
    description:
      'Batman is called to intervene when the mayor of Gotham City is murdered. Soon, his investigation leads him to uncover a web of corruption.',
    bgImage:
      'https://a-static.besthdwallpaper.com/batman-in-frount-of-good-sunrise-wallpaper-2880x1080-102678_89.jpg',
  },
  {
    id: 3,
    title: 'Dune',
    imdbScore: '80.0 / 100',
    rottenScore: '83%',
    description:
      "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions.",
    bgImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTms9hKqQpCGZvAcmywE8aC-GLzbPvffS5xXHuIm04IBDIMR8_8VjA5KnU&s=10',
  },
];

const HomeBanner = () => {
  return (
    <div className="relative w-full h-screen min-h-[600px] bg-black text-white overflow-hidden font-sans">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{
          clickable: true,
          el: '.custom-vertical-pagination',
          renderBullet: (index, className) => {
            return `<span class="${className} custom-bullet">${index + 1}</span>`;
          },
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id} className="relative w-full h-full">
            {/* Background Image & Gradient */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${movie.bgImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
            </div>

            {/* Banner Content */}
            <div className="relative z-10 h-full max-w-7xl mx-auto px-8 md:px-16 flex items-center">
              <div className="max-w-md space-y-4 pt-16">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                  {movie.title}
                </h1>

                {/* Ratings */}
                <div className="flex items-center space-x-8 text-xs font-medium text-gray-200">
                  <div className="flex items-center space-x-2">
                    <span className="bg-[#F5C518] text-black font-extrabold text-[10px] px-1.5 py-0.5 rounded">
                      IMDb
                    </span>
                    <span>{movie.imdbScore}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-base">🍅</span>
                    <span>{movie.rottenScore}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-xs md:text-sm leading-relaxed line-clamp-4">
                  {movie.description}
                </p>

                {/* Watch Trailer Button */}
                <div className="pt-2">
                  <button className="flex items-center space-x-3 bg-[#BE123C] hover:bg-rose-700 text-white px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors duration-200">
                    <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                      <FaPlay className="w-2 h-2 text-[#BE123C] ml-0.5" />
                    </div>
                    <span>WATCH TRAILER</span>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Чистый контейнер без Tailwind-классов позиции */}
        <div className="custom-vertical-pagination" />
      </Swiper>

      {/* Жесткие стили, которые Swiper НЕ СМОЖЕТ перебить */}
      <style jsx global>{`
        .custom-vertical-pagination {
          position: absolute !important;
          right: 2.5rem !important; /* Настройки отступа справа */
          top: 50% !important;
          transform: translateY(-50%) !important;
          z-index: 20 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-end !important;
          gap: 12px !important;
          width: auto !important;
          bottom: auto !important; /* Перебиваем авто-стили Swiper */
          left: auto !important;
        }

        .custom-vertical-pagination .custom-bullet {
          font-size: 12px;
          font-weight: 600;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.2s ease;
          background: transparent !important;
          opacity: 0.5 !important;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: auto !important;
          height: auto !important;
          margin: 0 !important;
        }

        .custom-vertical-pagination .swiper-pagination-bullet-active {
          color: #ffffff !important;
          opacity: 1 !important;
          font-size: 16px;
          font-weight: 700;
        }

        .custom-vertical-pagination .swiper-pagination-bullet-active::before {
          content: '—';
          margin-right: 6px;
          color: #ffffff;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default HomeBanner;