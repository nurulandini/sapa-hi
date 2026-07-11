import type { Complaint, Statistics } from "../types/complaint";

const API =
  "https://script.google.com/macros/s/AKfycbwYSZwFAHz55GBnnNjBs1u1ukpzTPw5GbLFCpsbZjqN250cnANknq9zIMv4hpZG9EMK/exec";

export async function getComplaints(): Promise<Complaint[]> {
  const res = await fetch(`${API}?action=list`);

  const json = await res.json();

  return json.data;
}

export async function searchComplaint(keyword: string): Promise<Complaint[]> {
  const res = await fetch(
    `${API}?action=search&q=${encodeURIComponent(keyword)}`,
  );

  const json = await res.json();

  return json.data;
}

export async function getStatistics(): Promise<Statistics> {
  const res = await fetch(`${API}?action=statistics`);

  const json = await res.json();

  return json.data;
}
