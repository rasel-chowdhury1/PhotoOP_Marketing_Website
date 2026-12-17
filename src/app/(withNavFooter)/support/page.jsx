import TextPage from "@/components/ui/TextPage";
import React from "react";

export const metadata = {
  title: "Support",
};

export default function Support() {
  return (
    <TextPage
      title="Support"
      intro="If you face any issues while using the Photo Op app or have any questions, feel free to contact us."
    >
      <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-secondary-color">
        <li>App usage issues</li>
        <li>Account-related help</li>
        <li>Booking or payment questions</li>
        <li>Feedback and suggestions</li>
      </ul>

      <dl className="my-10 grid grid-cols-1 gap-6 border-y border-line-color py-8 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-base-color">Email</dt>
          <dd className="mt-1">
            <a href="mailto:contact@photooprps.com">contact@photooprps.com</a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-base-color">
            Support Availability
          </dt>
          <dd className="mt-1">24/7, 7 days a week</dd>
        </div>
      </dl>

      <p>
        We aim to respond as quickly as possible and help resolve your concerns.
      </p>
    </TextPage>
  );
}
