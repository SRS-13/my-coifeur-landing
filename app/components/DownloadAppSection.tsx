import Image from "next/image";
import Link from "next/link";

export default function DownloadAppSection() {
  return (
    <section
      id="app"
      dir="rtl"
      className="scroll-mt-28 bg-white px-4 py-16 md:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px] ">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <img
              src="/images/icons/section-title-rect.svg"
              alt="My Coifeur"
              className="h-auto w-[50px] object-contain"
            />{" "}
            <h2 className="text-4xl font-extrabold md:text-5xl">
              <span className="text-[#a94fae]">حمل</span>{" "}
              <span className="text-[#3d253d]">التطبيق</span>
            </h2>
          </div>

          <p className="mt-4 text-base text-[#5e4d5d] md:text-xl">
            يوفر ماي كوفير صالونات وخدمات متنوعة للعناية بكِ
          </p>
        </div>

        {/* Banner */}
        <div className="relative mt-10 min-h-[300px] overflow-hidden rounded-[8px] md:min-h-[380px] lg:mt-14">
          <Image
            src="/images/download-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Content over background */}
          <div className="relative z-10 flex text-center min-h-[300px] items-center justify-center px-5 py-12 md:min-h-[380px] md:px-12 lg:justify-start lg:px-[260px]">
            <div className="max-w-[850px] text-center md:mr-20">
              <h3 className="text-3xl font-light text-center leading-[1.7] text-[#806f80] md:text-5xl lg:text-[52px]">
                <span className="font-bold text-[#a64daa]">حمل تطبيقنا</span>{" "}
                واستمتع بخدماتك في أي وقت وأي مكان
              </h3>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.mycoufier.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تحميل التطبيق من Google Play"
                  className="relative h-[62px] w-[205px] transition-transform duration-300 hover:-translate-y-1 md:h-[74px] md:w-[245px]"
                >
                  <Image
                    src="/images/play.svg"
                    alt="Get it on Google Play"
                    fill
                    sizes="245px"
                    className="object-contain"
                  />
                </Link>

                <Link
                  href="https://apps.apple.com/app/id6749721274"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تحميل التطبيق من App Store"
                  className="relative h-[62px] w-[205px] transition-transform duration-300 hover:-translate-y-1 md:h-[74px] md:w-[245px]"
                >
                  <Image
                    src="/images/app.svg"
                    alt="Download on the App Store"
                    fill
                    sizes="245px"
                    className="object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
