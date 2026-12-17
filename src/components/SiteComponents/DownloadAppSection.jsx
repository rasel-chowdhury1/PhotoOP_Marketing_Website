import React from "react";
import Container from "../ui/Container";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import StoreButtons from "../ui/StoreButtons";

const DownloadAppSection = () => {
  return (
    <section className="section border-y border-line-color bg-surface-color">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-last">
            <Image
              src={AllImages.dualSmartPhone}
              alt="Photo Op app showing a Snapper profile and a list of portfolios"
              sizes="(min-width: 1024px) 620px, 90vw"
              className="mx-auto h-auto w-full max-w-[620px]"
            />
          </div>
          <div>
            <h2 className="section-title mb-5">Relive Your Greatest Moments</h2>
            <p className="body-text max-w-[55ch]">
              Experience the joy of revisiting your most cherished memories. Our
              platform allows you to relive and celebrate your greatest moments,
              preserving them for you to enjoy forever.
            </p>
            <StoreButtons className="mt-8" />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default DownloadAppSection;
