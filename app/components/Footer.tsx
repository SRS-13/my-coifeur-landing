import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" dir="rtl" className="scroll-mt-28 bg-[#241520]">
      <div className="mx-auto max-w-7xl px-5 pb-[77px] pt-[55px] md:px-8">
        <div className="mx-auto flex max-w-[1220px] flex-col">
          {/* Footer top */}
          <div className="flex items-center justify-center border-b border-white/15 pb-[28px] lg:justify-between">
            <Link href="/" aria-label="الصفحة الرئيسية">
              <Image
                src="/images/footer-logo.svg"
                width={113}
                height={91}
                alt="My Coifeur"
                className="hidden h-auto w-[113px] lg:block"
              />
            </Link>

            <div className="flex items-center justify-center gap-2.5">
              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@my__coiffeur?_t=ZS-8y6Y8fgtzYG&_r=1"
                aria-label="TikTok"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-14 items-center justify-center border-2 border-[#a84fad] text-white transition-colors duration-300 hover:bg-[#a84fad]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.43 1c.02.818.165 1.66.498 2.465a5.58 5.58 0 0 0 2.815 2.94 6.78 6.78 0 0 0 2.75.57v2.31a9.39 9.39 0 0 1-2.69-.3 9.51 9.51 0 0 1-2.02-.81v7.32a6.8 6.8 0 1 1-6.81-6.81 6.7 6.7 0 0 1 2.19.36v2.36a3.46 3.46 0 1 0 2.38 3.29V1h1.43Z" />
                </svg>

                <span className="sr-only">TikTok</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/my__coiffeur?igsh=bXExdDlqM3E5azN4&utm_source=qr"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-14 items-center justify-center border-2 border-[#a84fad] text-white transition-colors duration-300 hover:bg-[#a84fad]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM17.5 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                </svg>

                <span className="sr-only">Instagram</span>
              </a>

              {/* Snapchat */}
              <a
                href="https://t.snapchat.com/98RpeMnz"
                aria-label="Snapchat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-14 items-center justify-center border-2 border-[#a84fad] text-white transition-colors duration-300 hover:bg-[#a84fad]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M11.987.001c-1.308 0-3.279.297-4.982 1.444a6.793 6.793 0 0 0-2.365 2.528c-.527 1.002-.76 2.047-.899 3.248-.056.476-.122 1.016-.206 1.482-.194 1.089-.45 1.594-.828 2.23-.199.332-.445.688-.741 1.165a.572.572 0 0 0 .046.688.576.576 0 0 0 .458.216c.098 0 .198-.022.297-.065.094-.04.195-.09.302-.141a1.148 1.148 0 0 1 .488-.124c.086 0 .162.01.234.032.143.044.27.124.42.216.153.096.327.203.543.313.415.218.974.417 1.586.6a5.804 5.804 0 0 0 1.377.248c.052.045.07.092.073.124-.007.059-.047.106-.12.142l-.173.081c-.262.114-.63.273-.91.533a1.37 1.37 0 0 0-.456 1.052c.02.67.46 1.26 1.214 1.72.617.373 1.335.553 2.13.553.056 0 .111-.001.167-.002.057.001.114.002.17.002.794 0 1.513-.18 2.13-.553.754-.46 1.193-1.05 1.214-1.72a1.37 1.37 0 0 0-.457-1.052c-.28-.26-.648-.42-.909-.533l-.174-.081c-.073-.036-.113-.083-.12-.142.003-.032.021-.08.073-.124.317-.031.758-.11 1.377-.248.612-.183 1.17-.382 1.585-.6.216-.11.39-.217.543-.313a1.04 1.04 0 0 1 .42-.216 1.37 1.37 0 0 1 .234-.032c.161 0 .336.042.488.124.107.051.208.101.302.14a.585.585 0 0 0 .595-.15.571.571 0 0 0 .046-.688c-.296-.477-.542-.833-.74-1.165-.379-.636-.635-1.141-.829-2.23a22.03 22.03 0 0 1-.206-1.482c-.14-1.2-.372-2.246-.899-3.248a6.794 6.794 0 0 0-2.365-2.528C15.27.298 13.296 0 11.987 0Z" />
                </svg>

                <span className="sr-only">Snapchat</span>
              </a>
            </div>
          </div>

          {/* Footer columns */}
          <div className="grid grid-cols-1 gap-10 pt-[52px] text-center md:grid-cols-2 lg:grid-cols-3 lg:gap-5 lg:text-right">
            {/* Contact */}
            <div className="flex flex-col gap-[21px] text-white">
              <strong className="text-[22px] leading-[1.4]">
                تواصل معنا
              </strong>

              <ul className="flex flex-col gap-3.5">
                <li className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-3.5 lg:justify-start">
                  <strong>العنوان</strong>
                  <span>مكة المكرمة، الغريف 3، 29347</span>
                </li>

                <li className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-3.5 lg:justify-start">
                  <strong>البريد</strong>

                  <a
                    href="mailto:info@mycoifeur.com.sa"
                    dir="ltr"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    info@mycoifeur.com.sa
                  </a>
                </li>

                <li className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-3.5 lg:justify-start">
                  <strong>الهاتف</strong>

                  <a
                    href="tel:+966535980961"
                    dir="ltr"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    (+966) 535980961
                  </a>
                </li>
              </ul>
            </div>

            {/* Download */}
            <div className="flex flex-col items-center gap-[30px] text-white lg:items-start">
              <strong className="text-[22px] leading-[1.4]">
                تحميل التطبيق
              </strong>

              <ul className="flex flex-col items-center gap-5 lg:items-start">
                <li>
                  <a
                    href="https://mycoifeur.chottu.link/mycoifeur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Image
                      src="/images/googleapp.png"
                      width={130}
                      height={46}
                      alt="تحميل التطبيق من Google Play"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://mycoifeur.chottu.link/mycoifeur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Image
                      src="/images/appstore.png"
                      width={130}
                      height={46}
                      alt="تحميل التطبيق من App Store"
                    />
                  </a>
                </li>
              </ul>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-[21px] text-white md:col-span-2 lg:col-span-1">
              <strong className="text-[22px] leading-[1.4]">
                روابط هامة
              </strong>

              <ul className="flex flex-col gap-3.5">
                <li>
                  <Link
                    href="/#about"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    تعريف بنا
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#app"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    تحميل التطبيق
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#services"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    خدماتنا
                  </Link>
                </li>

                <li>
                  <Link
                    href="/#gallery"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    المعرض
                  </Link>
                </li>

                <li>
                  <Link
                    href="/privacy-policy"
                    className="transition-colors hover:text-[#c36bc8]"
                  >
                    سياسة والخصوصية
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#160813] px-5 py-5">
        <p className="text-center text-sm text-white lg:text-lg lg:leading-loose">
          جميع الحقوق محفوظة | 2026 مؤسسة نور محمد تركي السبيعي
        </p>
      </div>
    </footer>
  );
}