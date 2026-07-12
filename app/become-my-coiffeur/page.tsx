import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "التقديم كمقدمة خدمة",
  description: "انضمي إلى ماي كوفير كمقدمة خدمة وابدئي خطوات التقديم الآن.",
};

function FormIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="h-11 w-11 shrink-0 text-white"
    >
      <path
        d="M14 7.5h17l7 7V39a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V10.5a3 3 0 0 1 3-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M31 7.5v7h7M17 21h14M17 27h14M17 33h9"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
      <path
        d="M7 14v30h25"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function BecomeMyCoiffeurPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-[#f7f1ff] text-[#8f7ab4]">
      <header className="flex min-h-[220px] items-center justify-center bg-[#927bb8] px-6 py-12 sm:min-h-[235px]">
        <Link
          href="/"
          aria-label="العودة إلى الصفحة الرئيسية"
          className="block transition-transform duration-300 hover:scale-105"
        >
          <Image
            src="/images/logo.svg"
            alt="My Coifeur"
            width={112}
            height={124}
            priority
            className="h-[118px] w-auto brightness-0 invert"
          />
        </Link>
      </header>

      <section
        dir="rtl"
        className="relative flex flex-1 flex-col items-center overflow-hidden px-5 pb-7 pt-10 text-center sm:pt-12"
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[58px] h-7 w-7 -translate-x-[118px] rotate-45 bg-white/35 blur-[1px] sm:top-[67px] sm:-translate-x-[165px]"
        />

        <div className="relative z-10">
          <h1 className="text-[42px] font-extrabold leading-tight tracking-tight text-[#907ab5] sm:text-[58px]">
            للتقديم
          </h1>
          <p className="mt-2 text-lg font-bold text-[#b7a9c9] sm:text-xl">
            يرجى ملئ البيانات التالية
          </p>
        </div>

        <div className="mt-20 flex flex-col items-center sm:mt-24">
          <a
            href="#application-form"
            className="group flex min-w-[290px] items-center justify-between gap-7 rounded-lg bg-[#927bb8] px-5 py-3 text-white shadow-[0_12px_16px_rgba(81,59,111,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#846cac] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#927bb8]/30 sm:min-w-[320px]"
          >
            <span className="text-right leading-tight">
              <span className="block text-xl font-bold sm:text-2xl">
                املئي البيانات
              </span>
              <span
                dir="ltr"
                className="mt-1 block font-[var(--font-manrope)] text-[11px] font-semibold tracking-[0.28em] text-white/90 sm:text-xs"
              >
                FILL THE FORM
              </span>
            </span>
            <FormIcon />
          </a>

          <p
            dir="ltr"
            className="mt-16 font-[var(--font-manrope)] text-lg font-semibold tracking-[0.45em] text-[#746489] sm:text-2xl"
          >
            MYCOIFEUR.SA
          </p>
        </div>

        <div
          dir="ltr"
          id="application-form"
          className="mt-auto flex items-center justify-center gap-2 px-4 py-10 sm:gap-3 sm:px-6 sm:py-12"
          aria-label="وسائل الدفع المدعومة"
        >
          <Image
            src="/images/sa-bank.webp"
            alt="Saudi Business Center"
            width={60}
            height={40}
            className="h-auto w-[60px] object-contain rounded-2xl"
          />
          <Image
            src="/images/tamara.png"
            alt="tamara"
            width={60}
            height={40}
            className="h-auto w-[60px] object-contain rounded-2xl"
          />
          <Image
            src="/images/tabby.jpg"
            alt="tabby"
            width={60}
            height={40}
            className="h-auto w-[60px] object-contain rounded-2xl"
          />
          <Image
            src="/images/appalepay.png"
            alt="appalepay"
            width={60}
            height={40}
            className="h-auto w-[60px] object-contain rounded"
          />
        </div>
      </section>
    </main>
  );
}
