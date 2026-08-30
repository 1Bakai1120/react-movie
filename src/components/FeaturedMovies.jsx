import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FiHeart, FiChevronLeft, FiChevronRight, FiChevronRight as FiArrowRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';

const featuredData = [
  {
    id: 1,
    title: 'Stranger Things',
    type: 'TV SERIES',
    countryYear: 'USA, 2016 - Current',
    imdbScore: '86.0 / 100',
    rottenScore: '97%',
    genres: 'Action, Adventure, Horror',
    poster: 'https://upload.wikimedia.org/wikipedia/ru/thumb/b/b1/Stranger_Things_season_1.jpg/330px-Stranger_Things_season_1.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  },
  {
    id: 2,
    title: 'Batman Begins',
    type: null,
    countryYear: 'USA, 2005',
    imdbScore: '82.0 / 100',
    rottenScore: '70%',
    genres: 'Action, Adventure',
    poster: 'https://i.redd.it/batman-begins-2005-this-live-action-film-by-christopher-v0-rj9dvwqkm5pa1.jpg?width=1100&format=pjpg&auto=webp&s=740b37fe76211ebd4db98cb1c39e3e89b2131ffe',
  },
  {
    id: 3,
    title: 'Spider-Man : Into The Spider Verse',
    type: null,
    countryYear: 'USA, 2018',
    imdbScore: '84.0 / 100',
    rottenScore: '87%',
    genres: 'Animation, Action, Adventure',
    poster: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png/250px-Spider-Man_Into_the_Spider-Verse_poster.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  },
  {
    id: 4,
    title: 'Dunkirk',
    type: null,
    countryYear: 'USA, 2017',
    imdbScore: '78.0 / 100',
    rottenScore: '94%',
    genres: 'Action, Drama, History',
    poster: 'https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/b2e7344e-d279-4e40-924c-e88c8dfb9fc6/180',
  },
];

const FeaturedMovies = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 bg-white text-black font-sans relative">
      {/* Заголовок и See More */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          Featured Movie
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
        <button className="featured-prev absolute -left-5 top-[35%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronLeft className="w-8 h-8" />
        </button>

        {/* Кнопка Вправо */}
        <button className="featured-next absolute -right-5 top-[35%] -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">
          <FiChevronRight className="w-8 h-8" />
        </button>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: '.featured-prev',
            nextEl: '.featured-next',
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
          {featuredData.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div className="flex flex-col group/card cursor-pointer">
                {/* Картинка карточки */}
                <div className="relative w-full aspect-[2/3] overflow-hidden mb-3">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />

                  {/* Бейдж TV SERIES (если есть) */}
                  {movie.type && (
                    <span className="absolute top-3 left-3 bg-gray-900/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {movie.type}
                    </span>
                  )}

                  {/* Кнопка Лайк */}
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-500/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-gray-500/50 transition-colors">
                    <FiHeart className="w-4 h-4" />
                  </button>
                </div>

                {/* Инфо под постер */}
                <span className="text-xs font-bold text-gray-400 mb-2">
                  {movie.countryYear}
                </span>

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

export default FeaturedMovies;