"use client";

import Image from "next/image";
import React from "react";

import { AllImages } from "../../../public/assets/AllImages";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";

// import required modules
import { EffectFade, Autoplay } from "swiper/modules";

const slides = [AllImages.banner1, AllImages.banner2, AllImages.banner3];

export default function Banner() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center ">
      <Swiper
        spaceBetween={0}
        draggable={false}
        effect={"fade"}
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        modules={[EffectFade, Autoplay]}
        className="mySwiper h-[90vh] w-full "
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Image
              src={slide}
              alt=""
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-primary-color"></div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute w-full h-[90vh] z-10 text-base-color text-center flex justify-center items-center">
        <div className="flex flex-col items-center px-4">
          <Image
            src={AllImages.logo}
            alt="Photo Op"
            priority
            sizes="(min-width: 1024px) 600px, (min-width: 768px) 520px, (min-width: 640px) 440px, 320px"
            className="w-[320px] max-w-full sm:w-[440px] md:w-[520px] lg:w-[600px] h-auto max-h-[60vh] object-contain"
          />
          <h1 className="mt-4 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight">
            Ready. Pose. Snap.
          </h1>
        </div>
      </div>
    </section>
  );
}
