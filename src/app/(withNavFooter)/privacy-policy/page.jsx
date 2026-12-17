/* eslint-disable react/no-unescaped-entities */
import TextPage from "@/components/ui/TextPage";
import React from "react";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicy() {
  return (
    <TextPage
      title="Privacy Policy"
      intro="This Privacy Policy outlines how Photo Op (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and shares your information when you use our website and services."
    >
      <div className="flex flex-col gap-10">
            <div className="sm:pl-6">
              <ul>
                <li className="font-semibold text-base-color">
                  Information We Collect:{" "}
                </li>
              </ul>
              <p>
                When you use the Photo Op platform, we may collect the following
                types of information.
              </p>
            </div>

            <div>
              <h2>
                1. Welfare Policy:
              </h2>
              <div className="mt-5 sm:pl-6">
                <ul>
                  <li className="font-semibold text-base-color">
                    Safety:{" "}
                  </li>
                </ul>
                <p>
                  If a user or snapper at any point of the session — prior or
                  during — feels unsafe, environment is not suitable or users
                  are unruly (this applies only to snapper) then either snapper
                  or user may reserve the right to cancel the session, provide
                  reason code, and the session will be automatically terminated.
                </p>
              </div>
              <div className="mt-6 sm:pl-6">
                <ul>
                  <li className="font-semibold text-base-color">
                    Attire Policy:{" "}
                  </li>
                </ul>
                <p>
                  No pornographic sessions are allowed. You must wear
                  appropriate clothing during your session. If you are not in
                  compliance with this policy the snapper reserves the right to
                  cancel your session and you will not be refunded.
                </p>
              </div>
            </div>
            <div>
              <h2>
                2. Profile Information:
              </h2>
              <p>
                We collect information you provide when you create or edit your
                profile, including your name, email address, and contact
                details.
              </p>
            </div>

            <div>
              <h2>
                3. Booking Information:
              </h2>
              <p>
                When you book a session, we collect details such as the date,
                time, location, and type of photography session. This includes
                any preferences or special requests you make during booking.
              </p>
            </div>

            <div>
              <h2>
                4. Payment Information:
              </h2>
              <p>
                If you choose to make a booking or purchase additional services,
                we collect payment information through our third-party
                processor, Stripe, to process your transaction securely.
              </p>
            </div>

            <div>
              <h2>
                5. Usage Information:
              </h2>
              <p>
                We collect data on how you interact with the platform, including
                your browsing activity, booking preferences, and use of
                features.
              </p>
            </div>

            <div>
              <h2>
                6. How We Use Your Information:
              </h2>
              <div className="flex flex-col gap-2">
                <p>
                  We may use the information we collect for the following
                  purposes:
                </p>
                <p>
                  To provide and enhance the functionality and user experience
                  of Photo Op.
                </p>
                <p>
                  To communicate with you about your account, bookings, and
                  platform updates.
                </p>
                <p>To process payments for services and bookings.</p>
                <p>
                  To personalize your experience and offer relevant
                  recommendations.
                </p>
                <p>
                  To enforce our Terms of Service and other legal agreements.
                </p>
                <p>To comply with legal obligations.</p>
              </div>
            </div>

            <div>
              <h2>
                7. Data Security:
              </h2>
              <p>
                We implement reasonable measures to safeguard your information
                from unauthorized access or misuse. However, no method of
                transmission or storage is completely secure.
              </p>
            </div>

            <div>
              <h2>
                8. Data Retention:
              </h2>
              <p>
                We retain your data for as long as necessary to provide our
                services, or as required by law, depending on the nature of the
                information.
              </p>
            </div>

            <div>
              <h2>
                9. Children's Privacy:
              </h2>
              <p>
                Photo Op is not intended for use by children under the age of
                13. We do not knowingly collect personal data from children.
              </p>
            </div>
      </div>
    </TextPage>
  );
}
