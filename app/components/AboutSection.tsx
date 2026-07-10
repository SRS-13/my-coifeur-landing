import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" dir="rtl" className="scroll-mt-28 bg-[#f3f8fa] px-4 py-16 md:px-8 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-2 text-3xl font-bold md:text-4xl">
            <img
              src="/images/icons/section-title-rect.svg"
              alt="My Coifeur"
              className="h-auto w-[50px] object-contain"
            />{" "}
            <span className="text-[#bd66c5]">مـ</span>
            <h2>
              <span className="text-[#b15aba]">ماي</span>{" "}
              <span className="text-[#3d253d]">كوفير</span>
            </h2>
          </div>

          <p className="mt-2 text-sm text-[#6f6170] md:text-base">
            لأن وقتك غالي وجمالك أهم
          </p>
        </div>

        {/* Main layout */}
        <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr] grid-cols-1">
          {/* Text card */}
          <div className="order-1 min-h-[460px] rounded-[28px] bg-white px-7 py-10 md:px-10 lg:min-h-[600px] lg:px-12">
            <div className="mx-auto max-w-[480px]">
              <Image
                src="/images/logo.svg"
                alt="My Coifeur"
                width={100}
                height={100}
                className="mx-auto h-auto w-[90px] object-contain"
              />

              <p className="mt-8 text-center text-sm leading-[2.25] text-[#231923] md:text-base">
                تطبيق تم تصميمه وفق اعلى المعايير العالمية وبأمكانيات كبيرة،
                ليلبي حاجة العمــلاء والمستخدمين في توفيـــــر افضل مقدمي
                الخدمات في مختلـــف المجــــالات ليكون في خدمة المستخدم في وقت
                قياسي وبأسعـار معقولة ، يدعم التطبيق نظام الخرائـــط الجغرافية
                لتوفير الطلب حســــب الموقع وبالسرعة المطلـــوبة . كمــــا يتوفر
                بالتطبيـــق تقييمات مقدمين الخدمة و تصنفياتهم بالاضافــه الي
                تتبع طلبك ومعرفتـــه المستجدات بخصوصـــة ومن الجـــانب الاخر
                يقــوم التطبيق بتوفير فرص العمل المستمر والمجدي لعدد كبير من
                مقدمي الخدمة وربطهم بقاعدة كبيرة جدا من العملاء في مختلف المناطق
                الجغرافية داخل المملكة العربية السعودية ، وقريبا في دول مجلس
                التعاون الخليجي
              </p>
            </div>
          </div>

          {/* Center images */}
          <div className="order-2 grid gap-3">
            <div className="relative min-h-[350px] overflow-hidden md:min-h-[470px] lg:min-h-[500px]">
              <Image
                src="/images/about-1.jpg"
                alt="خدمة تصفيف الشعر"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="relative min-h-[350px] overflow-hidden md:min-h-[470px] lg:min-h-[500px]">
              <Image
                src="/images/about-2.jpg"
                alt="خدمة العناية بالبشرة"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Left image */}
          <div className="order-3 relative min-h-[500px] overflow-hidden lg:min-h-[600px]">
            <Image
              src="/images/about-3.jpg"
              alt="صالون تجميل"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
