import Link from "next/link";

export default function JoinMyCoifeur() {
  return (
    <>
    <section id="join-my-coifeur" dir="rtl" className="scroll-mt-28 bg-white px-4 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-l from-[#4c294b] to-[#a94fae] px-6  h-[300px] text-center shadow-[0_20px_60px_rgba(76,41,75,0.2)] md:flex-row md:px-12 md:py-14 md:text-right lg:px-16">
        <h2 className="text-3xl font-extrabold leading-relaxed text-white md:text-4xl lg:text-5xl">
          انضم الآن كمقدمة خدمة في ماي كوفير
        </h2>

        <Link
          href="/become-my-coiffeur"
          className="shrink-0 rounded-full bg-white px-10 py-4 text-lg font-bold text-[#8f3f94] transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
        >
          ابدأ الآن
        </Link>
      </div>
    </section></>
  );
}