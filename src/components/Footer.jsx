import React from 'react';
import { FaFacebookSquare, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-12 bg-white text-gray-900 font-sans flex flex-col items-center justify-center space-y-9">
      {/* Иконки соцсетей */}
      <div className="flex items-center space-x-12 text-2xl text-gray-900">
        <a href="#facebook" className="hover:text-[#BE123C] transition-colors">
          <FaFacebookSquare />
        </a>
        <a href="#instagram" className="hover:text-[#BE123C] transition-colors">
          <FaInstagram />
        </a>
        <a href="#twitter" className="hover:text-[#BE123C] transition-colors">
          <FaTwitter />
        </a>
        <a href="#youtube" className="hover:text-[#BE123C] transition-colors">
          <FaYoutube />
        </a>
      </div>

      {/* Навигационные ссылки */}
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 text-sm md:text-base font-bold text-gray-900">
        <a href="#conditions" className="hover:text-[#BE123C] transition-colors">
          Conditions of Use
        </a>
        <a href="#privacy" className="hover:text-[#BE123C] transition-colors">
          Privacy & Policy
        </a>
        <a href="#press" className="hover:text-[#BE123C] transition-colors">
          Press Room
        </a>
      </div>

      {/* Копирайт */}
      <p className="text-xs md:text-sm font-bold text-gray-500 text-center">
        © 2021 MovieBox by Adriana Eka Prayudha
      </p>
    </footer>
  );
};

export default Footer;