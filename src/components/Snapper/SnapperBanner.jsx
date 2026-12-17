import Image from "next/image";
import React from "react";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";

const SnapperBanner = () => {
  return (
    <section className="relative flex min-h-[60vh] items-center py-20 text-base-color">
      <Image
        src={AllImages.snapperBanner}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-primary-color"></div>

      <Container className="relative z-10 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight">
          B.Y.O.B
        </h1>
        <p className="mt-4 text-2xl lg:text-3xl font-semibold">
          Be Your Own Boss
        </p>
        <p className="mx-auto mt-6 max-w-[60ch] text-base sm:text-lg leading-relaxed text-[#E0E0E0]">
          As a Snapper, you have the freedom to be your own boss, setting and
          managing your own schedule. With no limits on your earnings, your
          potential for growth is limitless!
        </p>
      </Container>
    </section>
  );
};

export default SnapperBanner;
