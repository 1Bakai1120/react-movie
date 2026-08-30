import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FiHeart, FiChevronLeft, FiChevronRight, FiChevronRight as FiArrowRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';

const newArrivalData = [
  {
    id: 1,
    title: 'Dune',
    countryYear: 'USA, 2021',
    imdbScore: '84.0 / 100',
    rottenScore: '75%',
    genres: 'Action, Adventure, Drama',
    poster: 'https://m.media-amazon.com/images/M/MVBMzU4MDA1NjkxN15BMl5BanBnXkFtZTgwMDM3MDIzMjE@._V1_.jpg',
  },
  {
    id: 2,
    title: 'No Time To Die',
    countryYear: 'USA, 2021',
    imdbScore: '76.0 / 100',
    rottenScore: '68%',
    genres: 'Action, Adventure, Thriller',
    poster: 'https://m.media-amazon.com/images/M/MVBYzg2MDRjZTAtMWI5Ny00OTBhLWIyNGItNmFiYTIzMDMwY2M1XkEyXkFqcGc@._V1_.jpg',
  },
  {
    id: 3,
    title: 'Shang-Chi and the Legend of the Ten Rings',
    countryYear: 'USA, 2021',
    imdbScore: '79.0 / 100',
    rottenScore: '71%',
    genres: 'Action, Adventure, Fantasy',
    poster: 'https://m.media-amazon.com/images/M/MVBN2EyZjI3MTEtN2I5LTA0YzhhLWE5NTItTzA2MmExNmU0YWQzXkEyXkFqcGc@._V1_.jpg',
  },
  {
    id: 4,
    title: "Don't Breathe 2",
    countryYear: 'USA, 2021',
    imdbScore: '61.0 / 100',
    rottenScore: '46%',
    genres: 'Action, Drama, Horror',
    poster: 'https://m.media-amazon.com/images/M/MVBZjI3MTYxNTAtY2VkOS00M2VhLTk4NDktYmU3Y2RhOWI2NDM2XkEyXkFqcGc@._V1_.jpg',
  },
];

const NewArrival = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 bg-white text-black font-sans relative">
      {/* Заголовок и See More */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          New Arrival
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
        <button className="new-prev absolute -left-6 top-[35%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronLeft className="w-8 h-8" />
        </button>

        {/* Кнопка Вправо */}
        <button className="new-next absolute -right-6 top-[35%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronRight className="w-8 h-8" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: '.new-prev',
            nextEl: '.new-next',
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
          {newArrivalData.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div className="flex flex-col group/card cursor-pointer">
                {/* Картинка карточки */}
                <div className="relative w-full aspect-[2/3] overflow-hidden mb-3">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />

                  {/* Кнопка Лайк */}
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-500/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-gray-500/50 transition-colors">
                    <FiHeart className="w-4 h-4" />
                  </button>
                </div>

                {/* Страна и год */}
                <span className="text-xs font-bold text-gray-400 mb-2">
                  {movie.countryYear}
                </span>

                {/* Название */}
                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-3 line-clamp-1 group-hover/card:text-[#BE123C] transition-colors">
                  {movie.title}
                </h3>

                {/* Рейтинги */}
                <div className="flex items-center justify-between text-xs font-medium text-gray-900 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="bg-[#F5C518] text-black font-extrabold text-[9px] px-1.5 py-0.5 rounded">
                      IMDb
                    </span>
                    <span className="text-gray-700 font-semibold">{movie.imdbScore}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-base">🍅</span>
                    <span className="text-gray-700 font-semibold">{movie.rottenScore}</span>
                  </div>
                </div>

                {/* Жанры */}
                <span className="text-xs font-bold text-gray-400">
                  {movie.genres}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default NewArrival;