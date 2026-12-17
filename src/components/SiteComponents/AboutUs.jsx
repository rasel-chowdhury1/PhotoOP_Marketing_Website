/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { aboutImg } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import FeatureRow from "../ui/FeatureRow";

export default function AboutUs() {
  return (
    <section id="about-us" className="section text-base-color scroll-mt-12">
      <Container>
        <h2 className="section-title mb-10 lg:mb-16">
          <span className="text-secondary-color">About</span> Us
        </h2>

        <div className="flex flex-col gap-16 lg:gap-28">
          <FeatureRow
            title="About Photo Op"
            images={[
              {
                src: aboutImg.about3,
                alt: "Snapper photographing a smiling woman by the sea",
              },
              {
                src: aboutImg.about2,
                alt: "Snapper photographing a woman beside a river in the city",
              },
              {
                src: aboutImg.about1,
                alt: "Snapper taking a photo indoors with a phone",
              },
            ]}
          >
            <p>
              At Photo Op, we believe every moment is worth capturing and
              cherishing. Our platform makes it simple to book passionate
              Snappers (photographer) on demand, anytime, anywhere, and at an
              affordable price—whether it's a wedding, birthday, or personal
              milestone. We’re here to ensure your most unforgettable memories
              are beautifully preserved by the right Snapper, with ease and
              convenience.
            </p>
          </FeatureRow>

          <FeatureRow
            reverse
            title="Meet our Snappers"
            images={[
              {
                src: aboutImg.profesonal1,
                alt: "Phone camera framing a portrait in a cafe",
              },
              {
                src: aboutImg.profesional2,
                alt: "Phone on a gimbal filming a city street",
              },
              {
                src: aboutImg.profesional3,
                alt: "Two phones capturing a sunset over a valley",
              },
            ]}
          >
            <p>
              Our Snappers bring diverse experiences, ensuring every moment is
              beautifully and authentically captured. They bring creativity,
              precision, and a keen eye for detail to every mini shoot, ensuring
              you get stunning photos every time.
            </p>
          </FeatureRow>

          <FeatureRow
            title="A Seamless Experience"
            images={[
              {
                src: aboutImg.experience2,
                alt: "Woman photographing a tree-lined path in autumn",
              },
              {
                src: aboutImg.experience1,
                alt: "Woman taking a photo at a marina",
              },
              {
                src: aboutImg.experience3,
                alt: "Guest photographing the stage at an event",
              },
            ]}
          >
            <p>
              At Photo Op, we strive to provide a seamless booking experience
              from start to finish. Our user-friendly platform ensures that
              finding and booking the right Snapper is effortless. With
              transparent pricing and a clear, straightforward process, Photo Op
              puts you in control of your mini photo session.
            </p>
          </FeatureRow>
        </div>
      </Container>
    </section>
  );
}
