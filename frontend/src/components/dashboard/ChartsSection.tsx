import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,  
} from "recharts";

import type { Statistics } from "../../types/complaint";

type Props = {
  statistics: Statistics | null;
};

const STATUS_COLORS = [
  "#ef4444", // merah
  "#f59e0b", // kuning
  "#22c55e", // hijau
  "#8b5cf6", // ungu
];

export default function ChartsSection({ statistics }: Props) {
  if (!statistics) return null;

  const statusData = [
    {
      name: "Pengaduan Baru",
      value: statistics.status.pengaduanBaru,
    },
    {
      name: "Diproses",
      value: statistics.status.pengaduanDiproses,
    },
    {
      name: "Selesai",
      value: statistics.status.kasusSelesai,
    },
    {
      name: "Lanjut Pengadilan",
      value: statistics.status.lanjutPengadilan,
    },
  ];

  const jenisData = [
    {
      name: "Hak",
      value: statistics.jenisPerselisihan.hak,
    },
    {
      name: "Kepentingan",
      value: statistics.jenisPerselisihan.kepentingan,
    },
    {
      name: "PHK",
      value: statistics.jenisPerselisihan.phk,
    },
    {
      name: "Upah",
      value: statistics.jenisPerselisihan.upah,
    },
    {
      name: "PKWT",
      value: statistics.jenisPerselisihan.pkwt,
    },
    {
      name: "BPJS",
      value: statistics.jenisPerselisihan.bpjs,
    },
    {
      name: "Mutasi",
      value: statistics.jenisPerselisihan.mutasi,
    },
    {
      name: "Diskriminasi",
      value: statistics.jenisPerselisihan.diskriminasi,
    },
    {
      name: "Lainnya",
      value: statistics.jenisPerselisihan.lainnya,
    },
  ];

  return (
    <section className="mt-10 grid gap-6 lg:grid-cols-2">
      {/* Pie */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800">
          Statistik Status Pengaduan
        </h3>

        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                innerRadius={55}
                paddingAngle={3}
              >
                {statusData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={STATUS_COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800">
          Jenis Perselisihan
        </h3>

        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={jenisData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
                fill="#dc2626"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}