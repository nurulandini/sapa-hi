import { ArrowRight, Archive, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import logoTapsel from "../../assets/logo/logo-tapsel.png";
import logoBangkit from "../../assets/logo/sinergi-bangkit.png";
import logoGaruda from "../../assets/logo/logo-garuda.png";
import logoKemnaker from "../../assets/logo/Logo-kemenaker.png";
import logoBanggaMelayani from "../../assets/logo/bangga-melayani.png";

import bupati from "../../assets/images/bupati.webp";
import wakil from "../../assets/images/wakil.webp";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-red-50 text-slate-800">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(#0f172a 1px, transparent 1px),
            linear-gradient(90deg,#0f172a 1px, transparent 1px)
          `,
          backgroundSize: "clamp(28px, 4vw, 48px) clamp(28px, 4vw, 48px)",
        }}
      />

      <div className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-green-300/30 blur-3xl sm:-left-40 sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-red-300/30 blur-3xl sm:-right-40 sm:h-[420px] sm:w-[420px]" />

      <section className="relative flex min-h-screen flex-col">
        <header className="px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
          <div className="mx-auto hidden max-w-7xl items-center gap-6 lg:grid lg:grid-cols-3">
            <div className="flex min-w-0 items-center gap-3 xl:gap-4">
              <img
                src={logoKemnaker}
                alt="Kementerian Ketenagakerjaan"
                className="h-10 w-auto shrink-0 xl:h-12"
              />

              <img
                src={logoTapsel}
                alt="Kabupaten Tapanuli Selatan"
                className="h-12 w-auto shrink-0 xl:h-14"
              />

              <div className="min-w-0">
                <h1 className="truncate text-xl font-black tracking-tight xl:text-2xl">
                  SAPA HI
                </h1>

                <p className="max-w-[22rem] text-xs text-slate-600 xl:text-sm">
                  Sarana Pengaduan Aspirasi Hubungan Industrial
                </p>
              </div>
            </div>

            <div className="flex justify-center px-4">
              <img
                src={logoGaruda}
                alt="Garuda Indonesia"
                className="h-16 w-auto max-w-full drop-shadow-sm xl:h-20"
              />
            </div>

            <div className="flex items-center justify-end gap-4 xl:gap-5">
              <img
                src={logoBanggaMelayani}
                alt="Bangga Melayani Bangsa"
                className="h-10 w-auto shrink-0 xl:h-12"
              />

              <img
                src={logoBangkit}
                alt="Sinergi Bangkit"
                className="h-10 w-auto shrink-0 xl:h-12"
              />
            </div>
          </div>

          <div className="mx-auto max-w-md space-y-4 lg:hidden">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-5">
              <img
                src={logoKemnaker}
                alt="Kementerian Ketenagakerjaan"
                className="h-8 w-auto shrink-0 sm:h-9"
              />

              <img
                src={logoTapsel}
                alt="Kabupaten Tapanuli Selatan"
                className="h-9 w-auto shrink-0 sm:h-10"
              />

              <img
                src={logoGaruda}
                alt="Garuda Indonesia"
                className="h-10 w-auto shrink-0 sm:h-11"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6">
              <img
                src={logoBanggaMelayani}
                alt="Bangga Melayani Bangsa"
                className="h-7 w-auto shrink-0 sm:h-8"
              />

              <img
                src={logoBangkit}
                alt="Sinergi Tapsel Bangkit"
                className="h-9 w-auto shrink-0 sm:h-10"
              />
            </div>
          </div>
        </header>

        <div className="flex-1 px-4 pb-10 pt-2 sm:px-6 sm:pb-14 md:pt-4 lg:px-10 lg:pb-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <span className="inline-flex max-w-full rounded-full bg-red-100 px-4 py-2 text-[11px] font-semibold text-red-700 sm:px-5 sm:text-xs md:text-sm">
                Dinas Ketenagakerjaan Kabupaten Tapanuli Selatan
              </span>

              <h2 className="mt-5 text-[clamp(2.5rem,8vw,4.75rem)] font-black leading-[0.95] tracking-tight sm:mt-7 lg:text-[clamp(3.5rem,5vw,5.5rem)]">
                SAPA HI
              </h2>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-red-600 to-green-600 lg:mx-0" />

              <p className="mx-auto mt-5 max-w-prose text-sm leading-7 text-slate-600 sm:text-base md:text-lg md:leading-8 lg:mx-0">
                Layanan digital untuk memudahkan masyarakat dalam menyampaikan
                pengaduan hubungan industrial secara cepat, transparan, mudah,
                dan akuntabel.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-10 lg:justify-start">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeDoAz07Xhx_Rypk3wov6NOpCS-uaMWVbVaV_kvOtUKCWN0ng/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 sm:w-auto sm:px-8"
                >
                  Ajukan Pengaduan
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/dashboard"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold shadow-md transition hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto sm:px-8"
                >
                  <FileText size={18} />
                  Lihat Daftar
                </Link>

                <a
                  href="https://sipadu.taplink.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-semibold shadow-md transition hover:-translate-y-0.5 hover:bg-slate-50 sm:w-auto sm:px-8"
                >
                  <Archive size={18} />
                  Lihat Arsip
                </a>
              </div>
            </div>

            <div className="order-1 relative mx-auto flex w-full max-w-[720px] justify-center lg:order-2 lg:max-w-none lg:justify-end">
              <div className="pointer-events-none absolute inset-x-8 bottom-0 top-8 rounded-full bg-gradient-to-br from-green-200/20 via-white to-red-200/20 blur-[80px] sm:inset-x-0 lg:bottom-6 lg:top-0 lg:w-[95%]" />

              <div className="relative flex w-full items-end justify-center gap-[-clamp(1rem,3vw,2rem)] sm:gap-3 lg:items-end lg:justify-center lg:gap-0">
                <div className="relative z-20 flex flex-1 basis-1/2 flex-col items-center self-end lg:basis-auto lg:self-end">
                  <img
                    src={bupati}
                    alt="Bupati Tapanuli Selatan"
                    className="h-[clamp(15rem,48vw,33rem)] w-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,.25)]"
                  />

                  <div className="-mt-6 w-[clamp(11rem,42vw,16rem)] rounded-2xl border border-white/70 bg-white/90 px-3 py-2 text-center shadow-[0_12px_30px_rgba(15,23,42,.12)] backdrop-blur-xl sm:-mt-8 sm:w-[clamp(13rem,28vw,18rem)] sm:px-5 sm:py-3">
                    <p className="whitespace-nowrap text-xs font-bold leading-tight sm:text-sm md:text-base">
                      Gus Irawan Pasaribu
                    </p>

                    <p className="text-[11px] leading-tight text-slate-500">
                      Bupati Tapanuli Selatan
                    </p>
                  </div>
                </div>

                <div className="relative z-10 -ml-[clamp(1rem,4vw,3rem)] flex flex-1 basis-1/2 flex-col items-center self-end lg:basis-auto lg:-ml-16 lg:self-end">
                  <img
                    src={wakil}
                    alt="Wakil Bupati"
                    className="h-[clamp(15rem,48vw,33rem)] w-auto object-contain drop-shadow-[0_25px_60px_rgba(15,23,42,.25)]"
                  />

                  <div className="-mt-6 w-[clamp(11rem,42vw,16rem)] rounded-2xl border border-white/70 bg-white/90 px-3 py-2 text-center shadow-[0_12px_30px_rgba(15,23,42,.12)] backdrop-blur-xl sm:-mt-8 sm:w-[clamp(13rem,28vw,18rem)] sm:px-5 sm:py-3">
                    <p className="whitespace-nowrap text-xs font-semibold leading-tight sm:text-sm md:text-base">
                      Jafar Syahbuddin Ritonga
                    </p>

                    <p className="text-[11px] leading-tight text-slate-500">
                      Wakil Bupati Tapanuli Selatan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
