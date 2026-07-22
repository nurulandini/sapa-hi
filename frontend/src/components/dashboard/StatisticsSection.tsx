import {
  Inbox,
 FileText,
  Clock3,
  CircleCheckBig,
  Scale
} from "lucide-react";

import StatCard from "./StatCard";

import type { Statistics } from "../../types/complaint";

interface Props {
  statistics: Statistics | null;
}

export default function StatisticsSection({
  statistics,
}: Props) {
  return (
    <section className="mt-10">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Ringkasan Pengaduan
        </h2>

        <p className="text-slate-500 mt-2">
          Statistik pengaduan terbaru.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">

        <StatCard
          title="Total Pengaduan"
          value={statistics?.total ?? 0}
          icon={<Inbox className="text-white" />}
          color="bg-red-600"
        />

        <StatCard
          title="Pengaduan Baru"
          value={statistics?.status.pengaduanBaru ?? 0}
          icon={<FileText className="text-white" />}
          color="bg-orange-500"
        />

        <StatCard
          title="Sedang Diproses"
          value={statistics?.status.pengaduanDiproses ?? 0}
          icon={<Clock3 className="text-white" />}
          color="bg-blue-600"
        />

        <StatCard
          title="Kasus Selesai"
          value={statistics?.status.kasusSelesai ?? 0}
          icon={<CircleCheckBig className="text-white" />}
          color="bg-green-600"
        />

        <StatCard
          title="Lanjut Pengadilan"
          value={statistics?.status.lanjutPengadilan ?? 0}
          icon={<Scale className="text-white" />}
          color="bg-purple-600"
        />

      </div>

    </section>
  );
}