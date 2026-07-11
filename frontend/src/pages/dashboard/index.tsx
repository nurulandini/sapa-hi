import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatisticsSection from "../../components/dashboard/StatisticsSection";
import ChartsSection from "../../components/dashboard/ChartsSection";
import SearchComplaint from "../../components/dashboard/SearchComplaint";
import SearchResult from "../../components/dashboard/SearchResult";
import LoadingState from "../../components/dashboard/LoadingState";

import { useStatistics } from "../../hooks/useStatistics";
import { searchComplaint } from "../../services/complaint.service";

import type { Complaint } from "../../types/complaint";

export default function DashboardPage() {
  const { statistics, loading } = useStatistics();

  const [keyword, setKeyword] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!keyword.trim()) return;

    try {
      setSearchLoading(true);

      const data = await searchComplaint(keyword);

      setComplaints(data);
      setSearched(true);
    } catch (error) {
      console.error(error);

      setComplaints([]);
      setSearched(true);
    } finally {
      setSearchLoading(false);
    }
  };

  if (loading) return <LoadingState />;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 lg:px-10">

        {/* BACK BUTTON */}

        <div className="mb-6">
          <Link
            to="/"
            className="
              inline-flex
              items-center
              gap-2
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-5
              py-3
              text-sm
              font-semibold
              text-slate-700
              shadow-sm
              transition-all
              duration-300
              hover:-translate-x-1
              hover:border-red-200
              hover:bg-red-50
              hover:text-red-600
            "
          >
            <ArrowLeft size={18} />
            Kembali ke Halaman Utama
          </Link>
        </div>

        <DashboardHeader />

        <StatisticsSection statistics={statistics} />

        <ChartsSection statistics={statistics} />

        <SearchComplaint
          keyword={keyword}
          loading={searchLoading}
          onKeywordChange={setKeyword}
          onSearch={handleSearch}
        />

        <SearchResult
          searched={searched}
          loading={searchLoading}
          complaints={complaints}
        />

      </div>
    </main>
  );
}