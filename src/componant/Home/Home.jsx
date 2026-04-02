import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import { PlusIcon } from '@heroicons/react/24/solid';
import img1 from '../../assets/couch 1.png';
import img2 from '../../assets/product-1.png';
import img3 from '../../assets/product-2.png';
import img4 from '../../assets/product-3.png';
import img5 from '../../assets/Mask group.png';
import img6 from '../../assets/Dotted.png';
import img7 from '../../assets/Mask group (1).png';
import img8 from '../../assets/Mask group (2).png';
import user1 from '../../assets/user-1 (1).jpg';
import user2 from '../../assets/user-2.jpg';
import blog1Img from '../../assets/post-1.png';
import blog1Img2 from '../../assets/post-2.png';
import blog1Img3 from '../../assets/post-3.png';
import sofa from '../../assets/sofa 1.png';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Home.css';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';
const socials = [
  { Icon: FaFacebookF, href: "#" },
  { Icon: FaInstagram, href: "#" },
  { Icon: FaTwitter, href: "#" },
  { Icon: FaLinkedinIn, href: "#" },
];
const products = [
  { id: 1, name: 'Nordic CHAIR', price: 50.00, image: { src: img1 }, desc: "Minimalist Scandinavian design featuring a 360-degree swivel for modern living." },
  { id: 2, name: 'Kruzo Aero Chair', price: 78.00, image: { src: img2 }, desc: "Ergonomic design with adjustable lumbar support for optimal comfort." },
  { id: 3, name: 'Ergonomic Chair', price: 43.00, image: { src: img3 }, desc: "Designed for long hours of sitting with superior back support." },
  { id: 4, name: 'Another Nordic Chair', price: 55.00, image: { src: img4 }, desc: "Contemporary design with clean lines and premium materials." },
  { id: 5, name: 'Luxury Sofa', price: 120.00, image: { src: img1 }, desc: "Opulent seating option with plush cushions and elegant finish." },
  { id: 6, name: 'Modern Stool', price: 35.00, image: { src: img2 }, desc: "Sleek and functional stool perfect for any modern space." },
];
const testimonials = [
  { id: 1, name: 'John Doe', job: 'Interior Designer', image: { src: user1 }, desc: "Modern furniture is more than just a functional necessity; it is the silent architecture of your daily life. Our collection celebrates the harmony between raw natural elements and refined industrial craftsmanship. By focusing on intentional silhouettes and organic textures, we create pieces that don't just fill a room—they define its soul, offering a timeless aesthetic that matures alongside your home." },
  { id: 2, name: 'Jane Smith', job: 'Architect', image: { src: user2 }, desc: "In a world where design trends come and go, our modern furniture collection stands as a testament to enduring style and thoughtful craftsmanship. We believe that true modern design is not just about aesthetics but about creating pieces that resonate with the way we live today. By blending clean lines with organic textures, we offer furniture that is both functional and deeply personal, allowing you to create spaces that are uniquely yours." },
  { id: 3, name: 'Emily Johnson', job: 'Home Decor Enthusiast', image: { src: user1 }, desc: "Creating beautiful spaces is my passion, and I love helping others bring their vision to life. Our modern furniture collection offers the perfect blend of style and functionality, ensuring that every piece contributes to a cohesive and inviting environment." },
  { id: 4, name: 'Michael Brown', job: 'Furniture Designer', image: { src: user2 }, desc: "As a designer, I am constantly inspired by the interplay of form and function. Our modern furniture collection is a reflection of this philosophy, where each piece is crafted with meticulous attention to detail and a commitment to quality. We strive to create furniture that not only looks stunning but also enhances the way you live." },
  { id: 5, name: 'Sarah Davis', job: 'Interior Stylist', image: { src: user1 }, desc: "Styling interiors is an art, and I am dedicated to helping clients create spaces that are both beautiful and functional. Our modern furniture collection provides the perfect foundation for any design project, offering versatile pieces that can be styled in countless ways to suit your unique taste." },
];
// Add these to your data array or a separate config file
const blogPosts = [
  {
    id: 1,
    title: 'First Time Home Owner Ideas',
    img: blog1Img, // Replace with your imported asset (e.g., blog1Img)
    author: 'Nana Ama',
    date: 'Nov 18th, 2022'
  },
  {
    id: 2,
    title: 'Minimalist Spaces, Maximum Flow',
    img: blog1Img2,
    author: 'Nana Ama',
    date: 'Nov 18th, 2022'
  },
  {
    id: 3,
    title: 'Incorporating Nature into Design',
    img: blog1Img3,
    author: 'Nana Ama',
    date: 'Nov 18th, 2022'
  },
];
export default function Home() {
  const { t } = useTranslation();
  if (!products || !Array.isArray(products)) return null;
  const translatedProducts = t('products', { returnObjects: true });
  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="bg-[#3b5d50] min-h-[80vh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">

            {/* Text Content */}
            <div className="text-white md:w-1/2 space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                {t('hero.title')} <br /> {t('hero.subtitle')}
              </h2>
              <p className="text-gray-300 text-lg">
                {t('hero.description')}
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-3 bg-yellow-400 text-[#3b5d50] font-bold rounded-full hover:bg-yellow-300 transition-all">
                  {t('hero.shopNow')}
                </button>
                <button className="px-8 py-3 border-2 border-gray-400 text-white font-bold rounded-full hover:border-white transition-all">
                  {t('hero.explore')}
                </button>
              </div>
            </div>

            {/* Image Content */}
            <div className="relative md:w-1/2 flex justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
              <img src={img1} alt="Couch" className="relative z-10 w-full max-w-lg object-contain" />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: PRODUCT SWIPER */}
      <section className="bg-[#eff2f1] py-12 overflow-hidden" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">

            {/* 1. Side Text */}
            <div className="md:w-1/4 pt-10">
              <h2 className="text-3xl font-bold text-[#2f2f2f] leading-tight">
                {t('featured.title')}
              </h2>
              <p className="text-gray-500 my-4 text-sm">
                {t('featured.description')}
              </p>
              <button className="px-10 py-3 bg-[#2f2f2f] text-white rounded-full hover:bg-black transition-all">
                {t('featured.explore')}
              </button>
            </div>

            {/* 2. The Slider */}
            <div className="md:w-3/4 w-full relative">
              <Swiper
                key={i18n.language} // CRITICAL: Forces Swiper to refresh RTL/LTR logic
                dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                navigation={{
                  nextEl: '.next-btn-custom',
                  prevEl: '.prev-btn-custom',
                }}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
                className="featured-swiper"
              >
                {products.map((item) => {
                  // Find the translated name for this specific product ID
                  const translation = translatedProducts.find(p => p.id === item.id);

                  return (
                    <SwiperSlide key={item.id}>
                      <div className="group relative flex flex-col items-center h-[420px] justify-end cursor-pointer">

                        <div className="z-10 transition-transform duration-300 group-hover:-translate-y-12">
                          <img
                            src={item.image.src}
                            alt={translation?.name || item.name}
                            className="w-48 h-48 object-contain drop-shadow-xl"
                          />
                        </div>

                        <div className="absolute inset-x-0 bottom-8 top-[30%] bg-[#dce5e4] rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-0"></div>

                        <div className="text-center z-10 pb-12">
                          <h3 className="font-bold text-gray-800 text-lg">
                            {translation?.name || item.name}
                          </h3>
                          <p className="font-extrabold text-black text-xl mt-1">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        <div className="absolute -bottom-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                          <div className="bg-black p-3 rounded-full text-white shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                            <PlusIcon className="w-6 h-6" />
                          </div>
                        </div>

                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              {/* 3. Control Buttons */}
              <div className="flex gap-2 mt-8 justify-center">
                <button className="prev-btn-custom p-3 rounded-full border border-gray-300 hover:bg-black hover:text-white transition-all cursor-pointer z-50">
                  {i18n.language === 'ar' ? '→' : '←'}
                </button>
                <button className="next-btn-custom p-3 rounded-full border border-gray-300 hover:bg-black hover:text-white transition-all cursor-pointer z-50">
                  {i18n.language === 'ar' ? '←' : '→'}
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3*/}
      <section className="bg-[#eff2f1] py-20 px-4 sm:px-6 lg:px-8" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5">
            <h2 className="text-4xl font-bold text-[#2f2f2f] mb-5">{t('whyChooseUs.title')}</h2>
            <p className="text-gray-500 mb-12 text-base leading-relaxed max-w-lg">{t('whyChooseUs.desc')}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              {[
                { key: 'shipping', icon: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" },
                { key: 'easyShop', icon: "M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" },
                { key: 'support', icon: "M16.712 4.33a9.027 9.027 0 0 1 1.652 1.306m-1.652-1.306-3.448 4.138m3.448-4.138a9.014 9.014 0 0 0-9.424 0" },
                { key: 'returns', icon: "M19.5 12c0-1.232-.046-2.453-.138-3.662m-14.862 3.662a4.006 4.006 0 0 0 3.7 3.7" }
              ].map((item) => (
                <div key={item.key} className="feature-item">
                  <div className="mb-4 bg-[#dce5e4] w-12 h-12 rounded-full flex items-center justify-center relative">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 text-[#2f2f2f] z-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                    </svg>
                  </div>
                  <h5 className="text-[#2f2f2f] font-bold text-lg mb-2">{t(`whyChooseUs.${item.key}`)}</h5>
                  <p className="text-gray-500 text-sm leading-relaxed">{t('whyChooseUs.featureDesc')}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-2/5 relative">
            <img src={img5} alt="Interior Design" className="rounded-3xl w-full object-cover z-10 relative" />
            <div className={`absolute -top-10 z-0 opacity-50 ${i18n.language === 'ar' ? '-right-10' : '-left-10'}`}>
              <img src={img6} alt="Pattern" className="w-40" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Help / Design */}
      <section className="bg-[#eff2f1] py-20 px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16 overflow-hidden" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="sec-left w-full lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-[400px]">
            <img src={img5} alt="Modern Living" className="w-full rounded-3xl shadow-xl object-cover z-10 relative" />
            <div className={`absolute -bottom-10 hidden md:block z-20 ${i18n.language === 'ar' ? '-left-10' : '-right-10'}`}>
              <img src={img7} alt="Detail" className="w-[180px] rounded-2xl border-8 border-[#eff2f1] shadow-lg" />
            </div>
          </div>
        </div>

        <div className="sec-right w-full lg:w-1/2 space-y-6">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            {t('help.title')} <br />
            <span className="text-gray-500 font-medium italic">{t('help.subtitle')}</span>
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">{t('help.desc')}</p>

          <div className="highlight grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            {t('help.points', { returnObjects: true }).map((text, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className={`text-black mt-1 ${i18n.language === 'ar' ? 'rotate-180' : ''}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </span>
                <h5 className="text-slate-800 font-semibold text-sm uppercase tracking-wide">{text}</h5>
              </div>
            ))}
          </div>

          <button className="px-10 py-4 bg-[#2f2f2f] text-white rounded-full font-semibold hover:bg-black transition-all">
            {t('help.btn')}
          </button>
        </div>
      </section>

      {/* SECTION 5 - Product Mini-Grid */}
      <section className="bg-[#eff2f1] py-16 px-4" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.slice(0, 3).map((product) => {
            // Find translated product data
            const transProduct = t('products', { returnObjects: true }).find(p => p.id === product.id);

            return (
              <div key={product.id} className="flex items-center gap-4">
                <div className="relative flex-shrink-0 w-32 h-32 bg-[#768582] rounded-2xl flex items-center justify-center">
                  <img
                    src={product.image.src}
                    alt={transProduct?.name}
                    className="w-full h-full object-contain scale-125 transform -translate-y-2"
                  />
                </div>

                <div className="flex flex-col space-y-1">
                  <h5 className="text-[#2f2f2f] font-bold text-base">{transProduct?.name}</h5>
                  <p className="text-gray-500 text-sm leading-tight max-w-[180px]">
                    {transProduct?.desc}
                  </p>
                  <button className="text-[#2f2f2f] text-xs font-bold w-fit hover:underline mt-1">
                    {t('sections.readMore')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6 - Testimonials */}
      <section className="bg-[#eff2f1] py-16 px-4 relative overflow-hidden" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="uppercase text-center tracking-[0.3em] text-amber-700 font-semibold my-12 text-2xl">
          {t('sections.testimonialsTitle')}
        </h2>

        {/* Arrows Wrapper - Fixed logic for AR */}
        <div className="relative max-w-5xl mx-auto hidden md:block">
          <button className="testi-prev absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-[#3b5d50] hover:text-white transition-all cursor-pointer">
            <svg className={`w-5 h-5 ${i18n.language === 'ar' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button className="testi-next absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-[#3b5d50] hover:text-white transition-all cursor-pointer">
            <svg className={`w-5 h-5 ${i18n.language === 'ar' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        <Swiper
          key={i18n.language}
          dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
          spaceBetween={30}
          pagination={{ clickable: true, dynamicBullets: true }}
          loop={true}
          navigation={{ nextEl: '.testi-next', prevEl: '.testi-prev' }}
          modules={[Pagination, Navigation]}
          className="mySwiper w-full max-w-4xl mx-auto py-12"
        >
          {/* Background Dotted Image */}
          <div className={`absolute top-0 z-0 opacity-30 pointer-events-none ${i18n.language === 'ar' ? 'left-4' : 'right-4'}`}>
            <img src={img6} alt="pattern" className="w-32 md:w-44" />
          </div>

          {/* Map through translated testimonials directly */}
          {t('testimonials', { returnObjects: true }).map((testimonial, index) => (
            <SwiperSlide key={testimonial.id}>
              <div className="flex flex-col space-y-6 text-center z-10 px-8 pb-16">
                <p className="text-gray-600 text-lg md:text-xl italic leading-relaxed max-w-2xl mx-auto">
                  "{testimonial.desc}"
                </p>
                <div className="flex flex-col items-center gap-3">
                  {/* Note: I used index here to map local images to translated objects */}
                  <img
                    src={testimonials[index].image.src}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-sm"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                    <p className="text-amber-700 text-sm uppercase tracking-widest font-semibold">
                      {testimonial.job}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* SECTION 7 */}
      <section className="bg-[#eff2f1] pt-12 pb-48 px-4 sm:px-6 lg:px-8" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16 px-2">
            <h2 className="text-4xl font-bold text-[#2f2f2f] tracking-tight">{t('blog.title')}</h2>
            <a href="#/" className="text-[#2f2f2f] font-semibold text-sm border-b-2 border-slate-900 pb-1 hover:text-amber-700 transition-colors">
              {t('blog.viewAll')}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {blogPosts.map((post, index) => {
              const transPost = t('blog.posts', { returnObjects: true })[index];
              return (
                <div key={post.id} className="group flex flex-col cursor-pointer">
                  <div className="overflow-hidden rounded-3xl mb-6 shadow-sm border border-slate-100">
                    <img src={post.img} alt={transPost?.title} className="w-full h-[260px] object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="space-y-2 px-2">
                    <h4 className="text-[#2f2f2f] font-semibold text-lg leading-snug group-hover:text-black transition-colors">
                      {transPost?.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <span>{i18n.language === 'ar' ? 'بواسطة' : 'by'}</span>
                      <strong className="text-slate-800 font-medium">{transPost?.author}</strong>
                      <span>{i18n.language === 'ar' ? 'في' : 'on'}</span>
                      <strong className="text-slate-800 font-medium">{transPost?.date}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* SECTION 8 */}
      <section
        className="bg-white pb-12 relative max-w-7xl mx-auto py-16 px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-[30px]"
        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Left Side: Content */}
        <div className="">
          <div className={`header flex items-center m-6 sm:m-8 ${i18n.language === 'ar' ? 'space-x-reverse' : ''}`}>
            {/* The SVG Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className={`w-7 h-7 text-gray-400 shrink-0 ${i18n.language === 'ar' ? 'ml-3' : 'mr-3'}`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>

            {/* The Text */}
            <h4 className="text-lg font-bold text-[#2f2f2f] leading-none">
              {t('newsletter.title')}
            </h4>
          </div>

          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder={t('newsletter.placeholderEmail')}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2f2f2f] transition-all"
            />
            <input
              type="text"
              placeholder={t('newsletter.placeholderName')}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2f2f2f] transition-all"
            />
            <button className="px-8 py-3 bg-[#35736E] text-white font-bold rounded-xl hover:bg-[#285854] transition-all shadow-lg active:scale-95 text-center m-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className={`size-6 ${i18n.language === 'ar' ? 'rotate-180' : ''}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>

        {/* Right Side: Image Container */}
        <div className={`relative flex justify-center ${i18n.language === 'ar' ? 'lg:justify-start' : 'lg:justify-end'}`}>
          <div className={`relative w-full max-w-md lg:max-w-lg lg:absolute lg:top-1/2 lg:-translate-y-1/2 ${i18n.language === 'ar' ? 'lg:left-0' : 'lg:right-0'}`}>
            <img
              src={sofa}
              alt="Newsletter"
              className="w-full h-auto object-cover rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* SECTION 9 */}
      <footer
        className="bg-white py-28 px-8 md:px-20 text-[#2f2f2f] my-5"
        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto">

          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-12">

            {/* Brand & Description */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Furni.</h2>
              <p className="text-[#6a6a6a] text-sm leading-relaxed mb-8 max-w-sm">
                {t('footer.brandDesc')}
              </p>

              <div className="flex gap-3">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-[#dce5e4] flex items-center justify-center text-[#2f2f2f] hover:bg-[#3b5d50] hover:text-white transition-all duration-300"
                  >
                    <social.Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:col-span-4 gap-8">
              <ul className="space-y-3 text-sm text-[#6a6a6a]">
                <li className="hover:text-black cursor-pointer">{t('footer.links.about')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.services')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.blog')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.contact')}</li>
              </ul>
              <ul className="space-y-3 text-sm text-[#6a6a6a]">
                <li className="hover:text-black cursor-pointer">{t('footer.links.support')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.knowledge')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.liveChat')}</li>
              </ul>
              <ul className="space-y-3 text-sm text-[#6a6a6a]">
                <li className="hover:text-black cursor-pointer">{t('footer.links.jobs')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.ourTeam')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.leadership')}</li>
                <li className="hover:text-black cursor-pointer">{t('footer.links.privacy')}</li>
              </ul>
              <ul className="space-y-3 text-sm text-[#6a6a6a]">
                {/* Dynamic Product names from your products array */}
                <li className="hover:text-black cursor-pointer">{t('products', { returnObjects: true })[0].name}</li>
                <li className="hover:text-black cursor-pointer">{t('products', { returnObjects: true })[1].name}</li>
                <li className="hover:text-black cursor-pointer">{t('products', { returnObjects: true })[2].name}</li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between text-xs text-[#6a6a6a] gap-4">
            <p>Copyright {new Date().getFullYear()}. {t('footer.copyright')}</p>
            <div className="flex gap-8">
              <span className="hover:text-black cursor-pointer">{t('footer.links.terms')}</span>
              <span className="hover:text-black cursor-pointer">{t('footer.links.privacy')}</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}