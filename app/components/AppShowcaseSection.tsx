"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type AppSlide = {
  id: number;
  image: string;
  title: string;
};

const appSlides: AppSlide[] = [
  {
    id: 1,
    image: "/images/gallery.png",
    title: "واجهة الطلبات",
  },
  {
    id: 2,
    image: "/images/gallery.png",
    title: "واجهة الترحيب",
  },
];

const AUTOPLAY_DELAY = 4000;

export default function AppShowcaseSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const goToPrevious = () => {
    setActiveSlide((current) =>
      current === 0 ? appSlides.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActiveSlide((current) =>
      current === appSlides.length - 1 ? 0 : current + 1,
    );
  };

  useEffect(() => {
    const interval = window.setInterval(goToNext, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, []);

  const getVisibleSlides = () => {
    return Array.from({ length: 4 }, (_, index) => {
      return appSlides[(activeSlide + index) % appSlides.length];
    });
  };

  return (
    <section id="gallery"
      dir="rtl"
      className="scroll-mt-28 overflow-hidden container  bg-[#FFF9FF] px-5 py-16 md:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <img
              src="/images/icons/section-title-rect.svg"
              alt="My Coifeur"
              className="h-auto w-[50px] object-contain"
            />{" "}
            <h2 className="text-4xl font-extrabold md:text-5xl">
              <span className="text-[#a94fae]">معرض</span>{" "}
              <span className="text-[#3d253d]">التطبيق</span>
            </h2>
          </div>

          <p className="mt-4 text-base text-[#584858] md:text-xl">
            يوفر ماي كوفير صالونات وخدمات متنوعة للعناية بكِ
          </p>
        </div>

        {/* Main content */}
        <div className="relative mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_420px] lg:gap-20">
          {/* Slider - right side */}
          <div className="relative min-w-0 lg:col-start-1">
            <div className="overflow-hidden rounded-[32px]">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translateX(${activeSlide * 100}%)`,
                }}
              >
                {appSlides.map((slide) => (
                  <div
                    key={slide.id}
                    className="relative h-[340px] w-full shrink-0 sm:h-[460px] md:h-[560px] lg:h-[620px]"
                  >
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 70vw"
                      className="object-contain object-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={goToPrevious}
              aria-label="الصورة السابقة"
              className="absolute left-3 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#3d253d] shadow-lg transition hover:text-[#a94fae] md:left-6 md:size-14"
            >
              <ChevronLeft className="size-6" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="الصورة التالية"
              className="absolute right-3 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#3d253d] shadow-lg transition hover:text-[#a94fae] md:right-6 md:size-14"
            >
              <ChevronRight className="size-6" />
            </button>

            <div className="mt-6 flex items-center justify-center gap-2">
              {appSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`عرض الصورة رقم ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeSlide
                      ? "w-8 bg-[#a94fae]"
                      : "w-2 bg-[#ddc6df]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Hand image - left side */}
          <div className="relative mx-auto h-[430px] w-full max-w-[410px] md:h-[590px] lg:col-start-2">
            <Image
              src="/images/hand.png"
              alt="تطبيق ماي كوفير على الهاتف"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 410px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
