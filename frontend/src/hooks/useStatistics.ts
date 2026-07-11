import { useEffect, useState } from "react";
import type { Statistics } from "../types/complaint";
import { getStatistics } from "../services/complaint.service";

export function useStatistics() {
  const [statistics, setStatistics] = useState<Statistics | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStatistics()
      .then(setStatistics)
      .finally(() => setLoading(false));
  }, []);

  return {
    statistics,
    loading,
  };
}