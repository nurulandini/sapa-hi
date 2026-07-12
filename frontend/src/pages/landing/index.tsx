import { ArrowRight, Archive, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import logoTapsel from "../../assets/logo/logo-tapsel.png";
import logoBangkit from "../../assets/logo/sinergi-bangkit.png";
import logoGaruda from "../../assets/logo/logo-garuda.png";
import logoKemnaker from "../../assets/logo/logo-kemenaker.png";
import logoBanggaMelayani from "../../assets/logo/bangga-melayani.png";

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

        <header className="px-6 py-6 lg:px-10">
          {/* ===================== */}
          {/* DESKTOP */}
          {/* ===================== */}

          <div className="mx-auto hidden max-w-7xl lg:grid grid-cols-3 items-center">
            {/* LEFT */}

            <div className="flex items-center gap-4">
              <img
                src={logoKemnaker}
                alt="Kementerian Ketenagakerjaan"
                className="h-12 w-auto"
              />

              <img
                src={logoTapsel}
                alt="Kabupaten Tapanuli Selatan"
                className="h-14 w-auto"
              />

              <div>
                <h1 className="text-2xl font-black tracking-tight">SAPA HI</h1>

                <p className="text-sm text-slate-600">
                  Sarana Pengaduan Aspirasi Hubungan Industrial
                </p>
              </div>
            </div>

            {/* CENTER */}

            <div className="flex justify-center">
              <img
                src={logoGaruda}
                alt="Garuda Indonesia"
                className="h-20 w-auto drop-shadow-sm"
              />
            </div>

            {/* RIGHT */}

            <div className="flex items-center justify-end gap-5">
              <img
                src={logoBanggaMelayani}
                alt="Bangga Melayani Bangsa"
                className="h-12 w-auto"
              />

              <img
                src={logoBangkit}
                alt="Sinergi Bangkit"
                className="h-12 w-auto"
              />
            </div>
          </div>

          {/* ===================== */}
          {/* MOBILE */}
          {/* ===================== */}

          <div className="mx-auto max-w-sm lg:hidden">
            {/* BARIS 1 */}

            <div className="flex items-center justify-center gap-5">
              <img
                src={logoKemnaker}
                alt="Kementerian Ketenagakerjaan"
                className="h-9 w-auto"
              />

              <img
                src={logoTapsel}
                alt="Kabupaten Tapanuli Selatan"
                className="h-10 w-auto"
              />

              <img
                src={logoGaruda}
                alt="Garuda Indonesia"
                className="h-11 w-auto"
              />
            </div>

            {/* BARIS 2 */}

            <div className="mt-5 flex items-center justify-center gap-6">
              <img
                src={logoBanggaMelayani}
                alt="Bangga Melayani Bangsa"
                className="h-8 w-auto"
              />

              <img
                src={logoBangkit}
                alt="Sinergi Tapsel Bangkit"
                className="h-10 w-auto"
              />
            </div>
          </div>
        </header>

        {/* HERO */}

        <div className="flex-1 px-6 pb-16 pt-4 md:pt-6">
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

              <div
                className="relative flex justify-center items-end gap-2 sm:gap-4 md:gap-0"
              >
                {/* Bupati */}

                <div className="relative z-20 flex flex-col items-center">
                  <img
                    src={bupati}
                    alt="Bupati Tapanuli Selatan"
                    className="
                      h-56
                      sm:h-72
                      md:h-[430px]
                      lg:h-[560px]
                      w-auto
                      object-contain
                      drop-shadow-[0_25px_60px_rgba(0,0,0,.25)]
                    "
                  />

                  <div
                    className="
                    -mt-8
                    sm:-mt-10
                    md:-mt-14

                    relative
                    z-30

                    w-36
                    sm:w-48
                    md:w-auto

                    rounded-2xl
                    border
                    border-white/70
                    bg-white/90
                    backdrop-blur-xl

                    px-3
                    py-2

                    sm:px-5
                    sm:py-3

                    shadow-[0_12px_30px_rgba(15,23,42,.12)]

                    text-center
                  "
                  >
                    <p className="text-sm font-bold md:text-base">
                      Gus Irawan Pasaribu
                    </p>

                    <p className="text-[11px] text-slate-500">
                      Bupati Tapanuli Selatan
                    </p>
                  </div>
                </div>

                {/* Wakil */}

                <div
                  className="
                  relative

                  flex
                  flex-col
                  items-center

                  md:-ml-14
                  lg:-ml-16
                "
                >
                  <img
                    src={wakil}
                    alt="Wakil Bupati"
                    className="
                      h-56
                      sm:h-72
                      md:h-[430px]
                      lg:h-[560px]
                      w-auto
                      object-contain
                      drop-shadow-[0_25px_60px_rgba(15,23,42,.25)]
                    "
                  />

                  <div
                    className="
                      -mt-8
                      sm:-mt-10
                      md:-mt-14

                      relative
                      z-20

                      w-36
                      sm:w-48
                      md:w-auto

                      rounded-2xl
                      border
                      border-white/70
                      bg-white/90
                      backdrop-blur-xl

                      px-3
                      py-2

                      sm:px-5
                      sm:py-3

                      shadow-[0_12px_30px_rgba(15,23,42,.12)]

                      text-center
                    "
                  >
                    <p className="text-sm font-semibold md:text-base">
                      Jafar Syahbuddin Ritonga
                    </p>

                    <p className="text-[11px] text-slate-500">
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
