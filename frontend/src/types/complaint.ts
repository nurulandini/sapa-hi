export interface Complaint {
  timestamp: string;
  noPelaporan: string;
  emailAddress: string;

  namaLengkap: string;
  nik: string;
  nomorHp: string;
  email: string;
  alamatLengkap: string;

  statusPelapor: string;

  namaPerusahaan: string;
  alamatPerusahaan: string;
  jabatan: string;

  jenisPerselisihan: string;
  uraianPermasalahan: string;
  upayaPenyelesaian: string;

  dokumenPendukung: string;
  suratPernyataan: string;

  status: string;
}

export interface Statistics {
  total: number;

  status: {
    pengaduanBaru: number;
    pengaduanDiproses: number;
    kasusSelesai: number;
    lanjutPengadilan: number;
  };

  jenisPerselisihan: {
    hak: number;
    kepentingan: number;
    phk: number;
    upah: number;
    pkwt: number;
    bpjs: number;
    mutasi: number;
    diskriminasi: number;
    lainnya: number;
  };
}
