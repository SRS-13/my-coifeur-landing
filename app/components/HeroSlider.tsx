"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type HeroSlide = {
  id: number;
  image: string;
  badge: string;
  title: string;
  description: string;
};

const slides: HeroSlide[] = [
  {
    id: 1,
    image: "/images/herosec.jpg",
    badge: "خدمة عصرية متكاملة في عالم التجميل",
    title: "بين يديك\nهنا في ماي كوفير",
    description: "أبرز خبيرات التجميل وفي مكان واحد",
  },
  {
    id: 2,
    image: "/images/herosec.jpg",
    badge: "الجمال يبدأ من اختيارك",
    title: "احجزي خدمتك\nبكل سهولة",
    description: "اختاري الخبيرة والخدمة والموعد المناسب لك",
  },
  {
    id: 3,
    image: "/images/herosec.jpg",
    badge: "خدمات تجميل احترافية",
    title: "جمالك أقرب\nمما تتخيلين",
    description: "تجربة مميزة تجمع الراحة والجودة",
  },
];

const AUTOPLAY_DELAY = 5000;

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[620px] overflow-hidden bg-[#342035] md:min-h-[760px] lg:min-h-[calc(100vh-92px)]"
      dir="rtl"
    >
      {/* Background slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === activeSlide
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-105 opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title.replace("\n", " ")}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Desktop overlay */}
      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(48,24,46,0.98)_0%,rgba(58,31,56,0.92)_26%,rgba(62,35,61,0.68)_48%,rgba(62,35,61,0.18)_75%,rgba(62,35,61,0.05)_100%)]" />

      {/* Bottom blur overlay */}
      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#342035]/80 to-transparent backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-center justify-end px-5 py-20 md:min-h-[760px] md:px-10 lg:min-h-[calc(100vh-92px)] lg:px-14">
        <div className="w-full max-w-xl text-right text-white">
          <div key={`content-${activeSlide}`} className="animate-hero-content">
            <div className="mb-5 flex items-center justify-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center">
                <img
                  src="/images/icons/white-rect.svg"
                  alt="Hero Icon"
                  className="h-5 w-5"
                />
              </span>

              <p className="text-sm font-semibold md:text-base">
                {slides[activeSlide].badge}
              </p>
            </div>

            <h1 className="whitespace-pre-line text-4xl font-bold leading-[1.35] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {slides[activeSlide].title}
            </h1>

            <p className="mt-5 text-base text-white/90 md:text-lg">
              {slides[activeSlide].description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-start gap-3">
              <a
                href="https://apps.apple.com/app/id6749721274"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تحميل التطبيق من App Store"
                className="group relative h-[50px] w-[150px] overflow-hidden rounded-md transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src="/images/appstore.png"
                  alt="Download on the App Store"
                  fill
                  sizes="150px"
                  className="object-contain"
                />
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.mycoufier.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تحميل التطبيق من Google Play"
                className="group relative h-[50px] w-[168px] overflow-hidden rounded-md transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src="/images/googleapp.png"
                  alt="Get it on Google Play"
                  fill
                  sizes="168px"
                  className="object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Slider dots */}
      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => {
          const isActive = index === activeSlide;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`عرض الشريحة رقم ${index + 1}`}
              className={`rounded-full border transition-all duration-300 ${
                isActive
                  ? "size-4 border-white bg-transparent p-[3px]"
                  : "size-3 border-transparent bg-white/30 hover:bg-white/60"
              }`}
            >
              {isActive && (
                <span className="block size-full rounded-full bg-white" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
