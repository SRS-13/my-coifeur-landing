import Image from "next/image";

type ServiceItem = {
  id: number;
  name: string;
  content: string;
  icon: string;
};

type ServicesApiResponse = {
  status: number;
  message: string;
  data: ServiceItem[];
};

const API_URL = "https://mycoifeur.com.sa/api/categories";

async function getServices(): Promise<ServiceItem[]> {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-Platform": "ios",
        "X-App-Version": "1.1.4",
      },
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      throw new Error(`Services API failed: ${response.status}`);
    }

    const result: ServicesApiResponse = await response.json();

    return Array.isArray(result.data) ? result.data : [];
  } catch (error) {
    console.error("Failed to load services:", error);
    return [];
  }
}

export default async function ServicesSection() {
  const services = await getServices();

  return (
    <section id="services" dir="rtl" className="scroll-mt-28 bg-[#f5fafc] px-5 py-20 md:px-10 lg:py-28">
      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2 text-4xl font-extrabold md:text-5xl">
              <img
                src="/images/icons/section-title-rect.svg"
                alt="My Coifeur"
                className="h-auto w-[50px] object-contain"
              />{" "}
              <span className="text-[#ad4fb5]">ماي</span>
              <span className="text-[#40263f]">كوفير</span>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#594a59] md:text-lg">
            &quot;صالونك في بيتك&quot; خدمات تجميلية متكاملة وفي بيتك
          </p>
        </div>

        {/* Loading failure / empty result */}
        {services.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-base text-[#594a59]">
              لا توجد خدمات متاحة حالياً
            </p>
          </div>
        ) : (
          <div className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-12 md:gap-x-14 lg:gap-x-20">
            {services.map((service) => (
              <article
                key={service.id}
                className="group flex w-[140px] flex-col items-center text-center md:w-[170px]"
              >
                <div className="relative flex size-[105px] items-center justify-center overflow-hidden rounded-full  transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_14px_30px_rgba(171,76,180,0.18)] md:size-[116px]">
                  <Image
                    src={service.icon}
                    alt={service.name}
                    width={82}
                    height={82}
                    unoptimized
                    className="size-[72px] object-contain transition-transform duration-300 group-hover:scale-110 md:size-[80px]"
                  />
                </div>

                <h3 className="mt-4 text-sm font-bold leading-7 text-[#171017] md:text-base">
                  {service.name}
                </h3>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
