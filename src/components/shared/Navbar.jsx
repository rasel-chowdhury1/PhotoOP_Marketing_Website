"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IoClose, IoMenu } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import Container from "../ui/Container";
import { cn } from "@/lib/utils";

const menu = [
  {
    name: "Home",
    link: "/",
  },
  // {
  //   name: "About App",
  //   link: "/about-the-app",
  // },
  {
    name: "About Us",
    link: "/#about-us",
  },
  {
    name: "Snapper",
    link: "/snapper",
  },
  {
    name: "Contact Us",
    link: "/contact-us",
  },
];

const downloadLink = { name: "Download App", link: "/download-app" };

const Navbar = () => {
  const path = usePathname();
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const ignoreScrollUntil = useRef(0);

  // Track whether the About Us section is in view on the home page
  useEffect(() => {
    if (path !== "/") {
      setActiveHash("");
      return;
    }

    const handleScroll = () => {
      if (Date.now() < ignoreScrollUntil.current) return;
      const section = document.getElementById("about-us");
      if (!section) return;
      const { top, bottom } = section.getBoundingClientRect();
      const offset = 120; // sticky navbar height + a little buffer
      setActiveHash(top <= offset && bottom > offset ? "#about-us" : "");
    };

    if (window.location.hash === "#about-us") {
      setActiveHash("#about-us");
      ignoreScrollUntil.current = Date.now() + 1000;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [path]);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!mobileMenuVisible) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuVisible(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuVisible]);

  const isActive = (link) => {
    if (link.startsWith("/#")) {
      return path === "/" && activeHash === link.slice(1);
    }
    if (link === "/") {
      return path === "/" && activeHash === "";
    }
    return path === link;
  };

  const select = (link) => {
    setActiveHash(link.startsWith("/#") ? link.slice(1) : "");
    // ignore scroll updates while smooth scrolling to the target
    ignoreScrollUntil.current = Date.now() + 1000;
    setMobileMenuVisible(false);
  };

  return (
    <header className="sticky top-0 left-0 w-full z-50 border-b border-white/10 bg-primary-color/90 backdrop-blur-md">
      <Container>
        {/* Equal side columns keep the links centered on every page */}
        <div className="grid h-[76px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          {path === "/" ? (
            // Home page shows the logo in the hero, so keep this space empty
            <div className="w-[90px] h-[60px]" aria-hidden="true" />
          ) : (
            <Link href="/" className="justify-self-start">
              <Image
                src={AllImages.logo}
                alt="Photo Op home"
                sizes="90px"
                className="w-[90px] h-[60px]"
              />
            </Link>
          )}

          <nav aria-label="Main" className="hidden h-full gap-10 lg:flex">
            {menu.map((item) => (
              <Link
                href={item.link}
                key={item.link}
                onClick={() => select(item.link)}
                aria-current={isActive(item.link) ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center text-[15px] font-medium transition-colors duration-200",
                  // Red line sitting on the bottom edge of the navbar
                  "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-center after:bg-secondary-color after:transition-transform after:duration-300 after:content-['']",
                  isActive(item.link)
                    ? "text-base-color after:scale-x-100"
                    : "text-muted-color after:scale-x-0 hover:text-base-color hover:after:scale-x-100"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <Link
            href={downloadLink.link}
            onClick={() => select(downloadLink.link)}
            aria-current={isActive(downloadLink.link) ? "page" : undefined}
            className="btn-primary hidden justify-self-end px-5 py-2.5 text-[15px] lg:inline-flex"
          >
            {downloadLink.name}
          </Link>

          <button
            type="button"
            aria-label={mobileMenuVisible ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuVisible}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuVisible(!mobileMenuVisible)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line-color text-base-color transition-colors duration-200 hover:border-muted-color lg:hidden"
          >
            {mobileMenuVisible ? (
              <IoClose className="h-6 w-6" />
            ) : (
              <IoMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={cn(
          "absolute inset-x-0 top-full border-b border-line-color bg-primary-color shadow-2xl transition-all duration-200 lg:hidden",
          mobileMenuVisible
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        )}
      >
        <Container className="flex flex-col pb-6 pt-3">
          {menu.map((item) => (
            <Link
              href={item.link}
              key={item.link}
              onClick={() => select(item.link)}
              aria-current={isActive(item.link) ? "page" : undefined}
              className={cn(
                "rounded-lg px-4 py-3.5 text-lg font-medium transition-colors duration-200",
                isActive(item.link)
                  ? "bg-surface-color text-base-color"
                  : "text-muted-color hover:text-base-color"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href={downloadLink.link}
            onClick={() => select(downloadLink.link)}
            aria-current={isActive(downloadLink.link) ? "page" : undefined}
            className="btn-primary mt-4 py-3.5"
          >
            {downloadLink.name}
          </Link>
        </Container>
      </nav>
    </header>
  );
};

export default Navbar;
