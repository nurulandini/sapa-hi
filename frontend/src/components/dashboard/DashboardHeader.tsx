import { ShieldAlert } from "lucide-react";

export default function DashboardHeader() {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg">
          <ShieldAlert size={28} />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
            SAPA HI
          </p>

          <h1 className="text-3xl font-bold text-slate-900 lg:text-4xl">
            Dashboard Pengaduan Hubungan Industrial
          </h1>
        </div>
      </div>

      <p className="mt-5 max-w-3xl leading-8 text-slate-600">
        Pantau perkembangan pengaduan hubungan industrial secara cepat,
        transparan, mudah, dan akuntabel. Gunakan nomor pelaporan yang telah
        diterima melalui email untuk melihat perkembangan pengaduan Anda.
      </p>
    </section>
  );
}
