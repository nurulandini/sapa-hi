import { useEffect, useState } from "react";
import type { Complaint } from "../types/complaint";
import { getComplaints } from "../services/complaint.service";

export function useComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getComplaints()
      .then(setComplaints)
      .finally(() => setLoading(false));
  }, []);

  return {
    complaints,
    loading,
  };
}