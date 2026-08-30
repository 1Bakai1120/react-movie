import React from 'react';
import { FiSearch, FiMenu } from 'react-icons/fi';

const Header = () => {
  return (
    // Важно: absolute вместо fixed, чтобы хедер не ездил за пользователем по странице
    <header className="w-full absolute z-50 top-0 left-0 bg-transparent py-6 px-8 md:px-16 flex items-center justify-between text-white font-sans">
      {/* Логотип */}
      <div className="flex items-center space-x-3 cursor-pointer select-none">
        <div className="w-10 h-10 rounded-full bg-[#BE123C] flex items-center justify-center shadow-lg">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <rect x="2" y="7" width="20" height="15" rx="3" />
            <path d="M17 2l-5 5-5-5" />
            <circle cx="12" cy="14.5" r="2.5" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white">
          MovieBox
        </span>
      </div>

      {/* Поиск */}
      <div className="relative w-1/3 max-w-md hidden md:block">
        <input
          type="text"
          placeholder="What do you want to watch?"
          className="w-full bg-transparent border border-white/40 rounded-md py-1.5 pl-4 pr-10 text-sm text-white placeholder-gray-300 focus:outline-none focus:border-white transition-colors"
        />
        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-white w-4 h-4 cursor-pointer" />
      </div>

      {/* Меню */}
      <div className="flex items-center space-x-6">
        <button className="text-sm font-semibold text-white hover:text-gray-300 transition-colors">
          Sign in
        </button>
        <button className="w-9 h-9 rounded-full bg-[#BE123C] flex items-center justify-center hover:bg-rose-700 transition-colors">
          <FiMenu className="w-5 h-5 text-white" />
        </button>
      </div>
    </header>
  );
};

export default Header;