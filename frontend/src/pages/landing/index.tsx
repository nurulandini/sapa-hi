import { ArrowRight, Archive, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import logoTapsel from "../../assets/logo/logo-tapsel.png";
import logoBangkit from "../../assets/logo/sinergi-bangkit.png";

import bupati from "../../assets/images/bupati.webp";
import wakil from "../../assets/images/wakil.webp";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-red-50 text-slate-800">
      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(#0f172a 1px, transparent 1px),
            linear-gradient(90deg,#0f172a 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Blur */}

      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-green-300/30 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-red-300/30 blur-3xl" />

      <section className="relative min-h-screen flex flex-col">
        {/* HEADER */}

        <header className="px-6 lg:px-10 py-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoTapsel} alt="" className="h-12 md:h-16" />

              <div>
                <h1 className="text-xl md:text-2xl font-bold">SAPA HI</h1>

                <p className="text-xs md:text-sm text-slate-600">
                  Sarana Pengaduan Aspirasi Hubungan Industrial
                </p>
              </div>
            </div>

            <img src={logoBangkit} alt="" className="h-10 md:h-16" />
          </div>
        </header>

        {/* HERO */}

        <div className="flex-1 px-6 pb-16 pt-8 md:pt-10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* LEFT */}

            <div className="text-center lg:text-left">
              <span className="inline-flex rounded-full bg-red-100 px-5 py-2 text-xs md:text-sm font-semibold text-red-700">
                Dinas Tenaga Kerja Kabupaten Tapanuli Selatan
              </span>

              <h2 className="mt-7 text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                SAPA HI
              </h2>

              <div className="mt-5 h-1 w-24 rounded-full bg-linear-to-r from-red-600 to-green-600 mx-auto lg:mx-0" />

              <p className="mt-6 text-base md:text-lg leading-8 text-slate-600 max-w-xl mx-auto lg:mx-0">
                Layanan digital untuk memudahkan masyarakat dalam menyampaikan
                pengaduan hubungan industrial secara cepat, transparan, mudah,
                dan akuntabel.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeDoAz07Xhx_Rypk3wov6NOpCS-uaMWVbVaV_kvOtUKCWN0ng/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
                >
                  Ajukan Pengaduan
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/dashboard"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-8 py-4 font-semibold shadow-md transition hover:-translate-y-1 hover:bg-slate-50"
                >
                  <FileText size={18} />
                  Lihat Daftar
                </Link>

                <a
                  href="https://sipadu.taplink.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-8 py-4 font-semibold shadow-md transition hover:-translate-y-1 hover:bg-slate-50"
                >
                  <Archive size={18} />
                  Lihat Arsip
                </a>
              </div>
            </div>

            {/* RIGHT */}

            <div className="relative flex justify-center items-end mt-10 lg:mt-0">
              {/* Glow */}

              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 lg:w-[520px] lg:h-[520px] rounded-full bg-gradient-to-br from-green-200/30 via-white to-red-200/30 blur-[90px]" />

              <div className="relative flex items-end justify-center">
                {/* Bupati */}

                <div className="relative z-20 flex flex-col items-center">
                  <img
                    src={bupati}
                    alt=""
                    className="
                    h-72
                    sm:h-96
                    md:h-[460px]
                    lg:h-[560px]
                    w-auto
                    object-contain
                    drop-shadow-[0_25px_60px_rgba(0,0,0,.25)]
                    "
                  />

                  <div
                    className="
                    -mt-12
                    md:-mt-14
                    relative
                    z-30
                    rounded-2xl
                    border
                    border-white/70
                    bg-white/90
                    backdrop-blur-xl
                    px-5
                    py-3
                    shadow-[0_12px_30px_rgba(15,23,42,.12)]
                    text-center
                  "
                  >
                    <p className="font-bold text-sm md:text-base">
                      Gus Irawan Pasaribu
                    </p>

                    <p className="text-xs text-slate-500">
                      Bupati Tapanuli Selatan
                    </p>
                  </div>
                </div>

                {/* Wakil */}

                <div className="relative -ml-8 sm:-ml-10 md:-ml-14 lg:-ml-16 flex flex-col items-center">
                  <img
                    src={wakil}
                    alt=""
                    className="
                    h-72
                    sm:h-96
                    md:h-[460px]
                    lg:h-[560px]
                    w-auto
                    object-contain
                    drop-shadow-[0_25px_60px_rgba(0,0,0,.25)]
                    "
                  />

                  <div
                    className="
                    -mt-12
                    md:-mt-14
                    relative
                    z-20
                    rounded-2xl
                    border
                    border-white/70
                    bg-white/90
                    backdrop-blur-xl
                    px-5
                    py-3
                    shadow-[0_12px_30px_rgba(15,23,42,.12)]
                    text-center
                  "
                  >
                    <p className="font-semibold text-sm md:text-base">
                      Jafar Syahbuddin Ritonga
                    </p>

                    <p className="text-xs text-slate-500">Wakil Bupati</p>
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
