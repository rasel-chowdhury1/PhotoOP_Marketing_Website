import React from "react";
import { FaCheck } from "react-icons/fa";
import Container from "../ui/Container";
import FeatureRow from "../ui/FeatureRow";
import { aboutImg } from "../../../public/assets/AllImages";

const requirements = [
  "Must be at least 18 years old.",
  "Individuals aged 16–17 may join with parent or legal guardian consent.",
  "All Snappers must successfully pass a background check.",
];

const SnapperTab = () => {
  return (
    <section className="section text-base-color">
      <Container>
        <div className="flex flex-col gap-16 lg:gap-28">
          <FeatureRow
            title="The best part about being a Snapper?"
            images={[
              {
                src: aboutImg.about1,
                alt: "Snapper taking a photo indoors with a phone",
              },
            ]}
          >
            <p>
              No prior experience is required! You can get started right away
              and develop your skills as you go.
            </p>
          </FeatureRow>

          <FeatureRow
            reverse
            title="What we look for in a Snapper"
            images={[
              {
                src: aboutImg.profesional3,
                alt: "Two phones capturing a sunset over a valley",
              },
            ]}
          >
            <p>
              We encourage Snappers to bring positive energy, creativity, and
              fun to every mini shoot, ensuring clients have an unforgettable
              experience!
            </p>
          </FeatureRow>

          <FeatureRow
            title="Snapper Requirements"
            images={[
              {
                src: aboutImg.experience2,
                alt: "Woman photographing a tree-lined path in autumn",
              },
            ]}
          >
            <ul className="flex flex-col gap-4">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <FaCheck
                    aria-hidden="true"
                    className="mt-1.5 shrink-0 text-secondary-color"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </FeatureRow>
        </div>
      </Container>
    </section>
  );
};

export default SnapperTab;
