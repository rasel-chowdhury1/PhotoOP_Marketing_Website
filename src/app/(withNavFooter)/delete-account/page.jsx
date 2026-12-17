import TextPage from "@/components/ui/TextPage";
import React from "react";

export const metadata = {
  title: "Delete Account",
};

const steps = [
  {
    title: "Step 1: Open Settings",
    description: 'Go to your profile and tap "Settings".',
    img: "https://res.cloudinary.com/nuzyf0ud/image/upload/v1789538741/Step_1_Delete.png",
    alt: "Open Settings",
  },
  {
    title: 'Step 2: Choose "Delete Account"',
    description: 'Scroll to the bottom and tap "Delete Account".',
    img: "https://res.cloudinary.com/nuzyf0ud/image/upload/v1789538887/Step_2_Delete.png",
    alt: "Choose Delete Account",
  },
  {
    title: "Step 3: Confirm Your Identity and Account Deletion",
    description:
      "When prompted, enter your account password or complete the required verification to confirm your identity.",
    img: "https://res.cloudinary.com/nuzyf0ud/image/upload/v1789539010/Step_3_Delete.png",
    alt: "Confirm Identity",
  },
];

export default function DeleteAccount() {
  return (
    <TextPage
      title="Steps to Delete Your Account"
      intro="Follow these steps to permanently delete your account from the Photo Op app."
    >
      <ol className="flex flex-col gap-14">
        {steps.map((step) => (
          <li
            key={step.title}
            className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 sm:gap-12"
          >
            <div>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={step.img}
              alt={step.alt}
              className="mx-auto max-h-[440px] w-full max-w-[320px] rounded-xl bg-white object-contain p-1"
            />
          </li>
        ))}
      </ol>
    </TextPage>
  );
}
