import {
  Building2,
  Calendar,
  FileText,
  Phone,
  User,
} from "lucide-react";

import type { Complaint } from "../../types/complaint";

interface Props {
  searched: boolean;
  loading: boolean;
  complaints: Complaint[];
}

function maskNik(nik: string) {
  if (!nik) return "-";

  return nik.substring(0, 6) + "**********";
}

function maskPhone(phone: string) {
  if (!phone) return "-";

  if (phone.length <= 4) return phone;

  return phone.substring(0, 4) + "******" + phone.slice(-2);
}

function maskEmail(email: string) {
  if (!email) return "-";

  const [name, domain] = email.split("@");

  if (!domain) return email;

  return (
    name.substring(0, 3) +
    "***@" +
    domain
  );
}

function statusBadge(status: string) {
  switch (status) {
    case "Pengaduan Baru":
      return "bg-blue-100 text-blue-700";

    case "Pengaduan Diproses":
      return "bg-yellow-100 text-yellow-700";

    case "Kasus Selesai":
      return "bg-green-100 text-green-700";
    
    case "Dilanjutkan ke Pengadilan Hubungan Industrial":
      return "bg-purple-100 text-purple-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function SearchResult({
  searched,
  loading,
  complaints,
}: Props) {
  if (!searched) {
    return (
      <div className="mt-8 rounded-3xl bg-white p-10 shadow-sm text-center text-slate-500">
        Silakan lakukan pencarian pengaduan.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mt-8 rounded-3xl bg-white p-10 shadow-sm text-center">
        Mencari data...
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="mt-8 rounded-3xl bg-white p-10 shadow-sm text-center">
        Data tidak ditemukan.
      </div>
    );
  }

  return (
    <section className="mt-8">

      <p className="mb-5 text-slate-600">
        Ditemukan <strong>{complaints.length}</strong> data.
      </p>

      <div className="space-y-5">

        {complaints.map((item) => (

          <div
            key={item.noPelaporan}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h3 className="text-xl font-bold text-slate-800">
                    {item.noPelaporan}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                      item.status,
                    )}`}
                  >
                    {item.status}
                  </span>

                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                  <div className="flex items-center gap-3">
                    <User size={18} />
                    <div>
                      <p className="text-xs text-slate-500">
                        Nama Pelapor
                      </p>

                      <p className="font-medium">
                        {item.namaLengkap}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Building2 size={18} />
                    <div>
                      <p className="text-xs text-slate-500">
                        Perusahaan
                      </p>

                      <p className="font-medium">
                        {item.namaPerusahaan}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone size={18} />
                    <div>
                      <p className="text-xs text-slate-500">
                        Nomor HP
                      </p>

                      <p>{maskPhone(item.nomorHp)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FileText size={18} />
                    <div>
                      <p className="text-xs text-slate-500">
                        Jenis Perselisihan
                      </p>

                      <p>{item.jenisPerselisihan}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      NIK
                    </p>

                    <p>{maskNik(item.nik)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Email
                    </p>

                    <p>{maskEmail(item.email)}</p>
                  </div>

                  <div className="md:col-span-2 flex items-center gap-3">
                    <Calendar size={18} />

                    <div>
                      <p className="text-xs text-slate-500">
                        Tanggal Pengaduan
                      </p>

                      <p>{item.timestamp}</p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        ))}

      </div>

    </section>
  );
}