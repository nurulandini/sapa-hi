interface Props {
  keyword?: string;
  loading?: boolean;
  onKeywordChange?: (value: string) => void;
  onSearch?: () => void;
}

export default function SearchComplaint({
  keyword = "",
  loading = false,
  onKeywordChange,
  onSearch,
}: Props) {
  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-slate-800">
          Lihat Riwayat Pengaduan Anda
        </h2>

        <p className="mt-2 leading-7 text-slate-500">
          Cari riwayat pengaduan menggunakan Nomor Pelaporan, Nama Pelapor,
          atau Nomor HP/WhatsApp.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row">
        <input
          type="text"
          value={keyword}
          placeholder="Masukkan  Nomor  Pengaduan"
          onChange={(e) => onKeywordChange?.(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onSearch?.();
            }
          }}
          className="h-14 flex-1 rounded-2xl border border-slate-300 px-5 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100"
        />

        <button
          onClick={onSearch}
          disabled={loading}
          className="h-14 rounded-2xl bg-red-600 px-8 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Mencari..." : "Cari Pengaduan"}
        </button>
      </div>
    </section>
  );
}