import React from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";

const ThankYou = () => {
  return (
    <section className="flex min-h-[75vh] items-center py-16 text-base-color">
      <Container className="flex flex-col items-center text-center">
        <Image
          alt="Photo Op"
          src={AllImages.logo}
          sizes="200px"
          className="h-auto w-[200px]"
        />
        <h1 className="section-title mt-8">We&apos;ll Be In Touch!</h1>
        <p className="body-text mt-5 max-w-[55ch]">
          Thank you for registering as a Snapper! We are reviewing your
          application, and you will receive a confirmation message soon.
        </p>
        <Link href="/" className="btn-primary mt-10">
          Go Back To Home
        </Link>
      </Container>
    </section>
  );
};

export default ThankYou;
