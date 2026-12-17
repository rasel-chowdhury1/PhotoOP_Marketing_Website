"use client";
import React, { useState } from "react";
import Container from "../ui/Container";
import Accordion from "../ui/Accordion";
import { cn } from "@/lib/utils";

const FAQ = () => {
  const [activeButton, setActiveButton] = useState("general");

  const generalData = [
    {
      title: "What is PhotoOp?",
      content:
        "PhotoOp is a mobile app that connects you with Snappers for any occasion, making bookings for weddings, corporate events, or personal photoshoots simple, convenient, and affordable.",
    },
    {
      title: "How does it work? ",
      content:
        "Browse Snappers, explore portfolios, and book your preferred photographer. After your session, receive your photos through the app or an external gallery link.",
    },
    {
      title: "What types of events can I book?",
      content:
        "You can book Snappers for personal shoots, weddings, corporate events, family gatherings, and more.",
    },
  ];

  const aboutSnappersData = [
    {
      title: "What’s a Snapper?",
      content:
        "A type of Photographer who has a wide range of experience, creative flair, flexibility, and meticulous attention.",
    },
    {
      title: "Do I have to be a professional Photographer?",
      content: "No, no experience is required.",
    },
    {
      title: " What is required to become a Snapper?",
      content: `Must be at least 18 years old.
Individuals aged 16–17 may join with parent or legal guardian consent.
All Snappers must successfully pass a background check.`,
    },
    // {
    //   title: "What’s the age requirement to be a Snapper?",
    //   content: "You must be at least 18.",
    // },
  ];

  const tabs = [
    { id: "general", label: "General", data: generalData },
    { id: "aboutSnappers", label: "About Snappers", data: aboutSnappersData },
  ];
  const activeTab = tabs.find((tab) => tab.id === activeButton);

  return (
    <section className="section">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="section-title mb-8">
              <span className="text-secondary-color">Frequently</span> Asked
              Questions
            </h2>
            <div className="flex gap-6 border-b border-line-color lg:flex-col lg:items-start lg:gap-1 lg:border-b-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeButton === tab.id}
                  onClick={() => setActiveButton(tab.id)}
                  className={cn(
                    "-mb-px border-b-2 py-3 text-lg transition-colors duration-200 lg:mb-0 lg:border-b-0 lg:border-l-2 lg:py-2 lg:pl-4",
                    activeButton === tab.id
                      ? "border-secondary-color font-semibold text-base-color"
                      : "border-transparent text-muted-color hover:text-base-color"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 lg:border-t lg:border-line-color">
            {activeTab.data.map((item) => (
              <Accordion
                key={item.title}
                title={item.title}
                content={item.content}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
