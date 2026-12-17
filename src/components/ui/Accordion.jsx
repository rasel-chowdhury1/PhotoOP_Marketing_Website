"use client";

import { cn } from "@/lib/utils";
import { useId, useState } from "react";
import { GoPlus } from "react-icons/go";

const Accordion = ({ title, content, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={cn("border-b border-line-color", className)}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-base-color"
        >
          {title}
          <GoPlus
            aria-hidden="true"
            className={cn(
              "shrink-0 text-2xl text-secondary-color transition-transform duration-300",
              isOpen && "rotate-45"
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        className={cn(
          "grid transition-all duration-300",
          isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="body-text max-w-[65ch] pb-6 pr-10">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
