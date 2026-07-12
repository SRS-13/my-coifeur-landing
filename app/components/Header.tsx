"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "الرئيسية", href: "/#home" },
  { label: "عن الشركة", href: "/#about" },
  { label: "خدماتنا", href: "/#services" },
  { label: "المعرض", href: "/#gallery" },
  { label: "حمل التطبيق", href: "/#app" },
  { label: "انضمي إلى ماي كوفير", href: "/#join-my-coifeur" },
  { label: "إتصل بنا", href: "/#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sectionIds = navItems.map((item) => item.href.split("#")[1]);
      const scrollPosition = window.scrollY + 160;
      let currentSection = "home";

      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId);

        if (section && section.offsetTop <= scrollPosition) {
          currentSection = sectionId;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      dir="rtl"
      className={`sticky top-0 z-50 my-2 w-full bg-white transition-all duration-300 ${
        isScrolled ? "shadow-[0_6px_25px_rgba(0,0,0,0.09)]" : "shadow-none"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between bg-white px-5 transition-all duration-300 md:px-10 lg:px-14 `}
      >
        <Link href="/#home" className="relative shrink-0 my-2">
          <Image
            src="/images/logo.svg"
            alt="My Coifeur"
            width={104}
            height={90}
            priority
            className={`h-auto object-contain transition-all duration-300
            `}
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.split("#")[1];
            const isActive = activeSection === sectionId;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-3 text-[16px] font-medium text-black transition-colors duration-300 hover:text-[#9c4ca5] ${
                  isActive
                    ? "text-[#9c4ca5] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-full after:bg-[#9c4ca5]"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(true)}
          className="flex size-10 flex-col items-center justify-center gap-[5px] rounded-md md:hidden"
        >
          <span className="h-[2px] w-6 bg-[#4c294b]" />
          <span className="h-[2px] w-6 bg-[#4c294b]" />
          <span className="h-[2px] w-6 bg-[#4c294b]" />
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-[100] flex min-h-dvh flex-col items-center bg-white md:hidden"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-10 flex size-12 items-center justify-center"
          >
            <span className="absolute h-px w-7 rotate-45 bg-black" />
            <span className="absolute h-px w-7 -rotate-45 bg-black" />
          </button>

          <nav className="flex flex-1 flex-col items-center justify-center gap-8 pb-8">
            {navItems.map((item) => {
              const sectionId = item.href.split("#")[1];
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative py-2 text-base font-medium transition-colors hover:text-[#9c4ca5] ${
                    isActive
                      ? "text-[#9c4ca5] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-full after:bg-[#9c4ca5]"
                      : "text-[#292329]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
