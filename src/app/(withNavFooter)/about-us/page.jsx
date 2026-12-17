import TextPage from "@/components/ui/TextPage";
import React from "react";

export const metadata = {
  title: "About PhotoOp",
  description: "photographer booking app",
};

export default function AboutUs() {
  return (
    <TextPage title="About Us">
      <p>
        Welcome to PhotoOp, the premier photographer booking app. We connect you
        with skilled Snappers for any occasion—from weddings to corporate
        events—anytime, anywhere. Our platform is designed for your convenience,
        making booking easy and saving you time, money, and effort. With
        PhotoOp, capturing your special moments and enjoying a memorable
        mini-photo shoot has never been more easy.
      </p>
      <p className="mt-8">Thank you for choosing Photo Op!</p>
      <p className="mt-1 font-semibold text-base-color">The Photo Op Team</p>
    </TextPage>
  );
}
