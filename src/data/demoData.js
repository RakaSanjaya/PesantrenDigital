// Demo data for Pesantren Digital Pro

// Sample Santri (Students)
export const santriData = [
  {
    id: "STR001",
    nama: "Ahmad Fauzi",
    kelas: "2A Tahfizh",
    program: "Tahfidz Quran",
    foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
    saldo: 125500,
    rfidCard: "RFID-001-2024",
    status: "aktif",
    tanggalMasuk: "2023-07-15",
    waliId: "WLI001",
    hafalanProgress: {
      currentJuz: 28,
      totalHalaman: 20,
      hafalanHalaman: 15,
      persentase: 75,
      targetSelesai: "2024-04-30",
    },
  },
  {
    id: "STR002",
    nama: "Fatimah Azzahra",
    kelas: "1B Tahfizh",
    program: "Tahfidz Quran",
    foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatimah",
    saldo: 89000,
    rfidCard: "RFID-002-2024",
    status: "aktif",
    tanggalMasuk: "2024-01-10",
    waliId: "WLI001",
    hafalanProgress: {
      currentJuz: 25,
      totalHalaman: 20,
      hafalanHalaman: 8,
      persentase: 40,
      targetSelesai: "2024-06-30",
    },
  },
  {
    id: "STR003",
    nama: "Muhammad Rizki",
    kelas: "2A Tahfizh",
    program: "Tahfidz Quran",
    foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rizki",
    saldo: 250000,
    rfidCard: "RFID-003-2024",
    status: "aktif",
    tanggalMasuk: "2023-07-15",
    waliId: "WLI002",
    hafalanProgress: {
      currentJuz: 29,
      totalHalaman: 20,
      hafalanHalaman: 18,
      persentase: 90,
      targetSelesai: "2024-03-15",
    },
  },
  {
    id: "STR004",
    nama: "Aisyah Putri",
    kelas: "1B Tahfizh",
    program: "Tahfidz Quran",
    foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisyah",
    saldo: 45000,
    rfidCard: "RFID-004-2024",
    status: "aktif",
    tanggalMasuk: "2024-01-10",
    waliId: "WLI003",
    hafalanProgress: {
      currentJuz: 24,
      totalHalaman: 20,
      hafalanHalaman: 5,
      persentase: 25,
      targetSelesai: "2024-08-30",
    },
  },
];

// Sample Wali Santri (Parents)
export const waliData = [
  {
    id: "WLI001",
    nama: "Bapak Hasan Abdullah",
    email: "wali@demo.com",
    password: "demo123",
    telepon: "081234567890",
    alamat: "Jl. Merdeka No. 45, Jakarta Selatan",
    santriIds: ["STR001", "STR002"],
  },
  {
    id: "WLI002",
    nama: "Ibu Siti Aminah",
    email: "aminah@demo.com",
    password: "demo123",
    telepon: "081234567891",
    alamat: "Jl. Pahlawan No. 12, Bandung",
    santriIds: ["STR003"],
  },
  {
    id: "WLI003",
    nama: "Bapak Ahmad Dahlan",
    email: "dahlan@demo.com",
    password: "demo123",
    telepon: "081234567892",
    alamat: "Jl. Sudirman No. 88, Surabaya",
    santriIds: ["STR004"],
  },
];

// Sample Merchants
export const merchantData = [
  {
    id: "MRC001",
    nama: "Kantin Al-Barakah",
    email: "kantin@demo.com",
    password: "demo123",
    kategori: "Kantin",
    lokasi: "Gedung Utama Lt. 1",
    status: "aktif",
  },
  {
    id: "MRC002",
    nama: "Koperasi Santri",
    email: "koperasi@demo.com",
    password: "demo123",
    kategori: "Koperasi",
    lokasi: "Gedung Utama Lt. 1",
    status: "aktif",
  },
  {
    id: "MRC003",
    nama: "Laundry An-Nuur",
    email: "laundry@demo.com",
    password: "demo123",
    kategori: "Laundry",
    lokasi: "Asrama Putra",
    status: "aktif",
  },
];

// Sample Ustadz (Teachers)
export const ustadzData = [
  {
    id: "UST001",
    nama: "Ustadz Abdul Rahman",
    email: "ustadz@demo.com",
    password: "demo123",
    spesialisasi: "Tahfidz Quran",
    kelas: ["2A Tahfizh"],
  },
  {
    id: "UST002",
    nama: "Ustadzah Khadijah",
    email: "khadijah@demo.com",
    password: "demo123",
    spesialisasi: "Tahfidz Quran",
    kelas: ["1B Tahfizh"],
  },
];

// Sample Admin
export const adminData = [
  {
    id: "ADM001",
    nama: "Administrator Pesantren",
    email: "admin@demo.com",
    password: "demo123",
    role: "Super Admin",
  },
];

// Sample Transactions
export const transactionData = [
  {
    id: "TRX001",
    santriId: "STR001",
    merchantId: "MRC001",
    merchantNama: "Kantin Al-Barakah",
    nominal: 15000,
    tipe: "debit",
    kategori: "Kantin",
    tanggal: "2024-12-15T08:30:00",
    status: "sukses",
  },
  {
    id: "TRX002",
    santriId: "STR001",
    merchantId: "MRC002",
    merchantNama: "Koperasi Santri",
    nominal: 25000,
    tipe: "debit",
    kategori: "Buku",
    tanggal: "2024-12-14T10:15:00",
    status: "sukses",
  },
  {
    id: "TRX003",
    santriId: "STR001",
    merchantId: null,
    merchantNama: "Top-up via BCA",
    nominal: 100000,
    tipe: "kredit",
    kategori: "Top-up",
    tanggal: "2024-12-13T14:00:00",
    status: "sukses",
  },
  {
    id: "TRX004",
    santriId: "STR001",
    merchantId: "MRC003",
    merchantNama: "Laundry An-Nuur",
    nominal: 35000,
    tipe: "debit",
    kategori: "Laundry",
    tanggal: "2024-12-12T16:45:00",
    status: "sukses",
  },
  {
    id: "TRX005",
    santriId: "STR001",
    merchantId: "MRC001",
    merchantNama: "Kantin Al-Barakah",
    nominal: 12000,
    tipe: "debit",
    kategori: "Kantin",
    tanggal: "2024-12-11T12:30:00",
    status: "sukses",
  },
  {
    id: "TRX006",
    santriId: "STR002",
    merchantId: "MRC001",
    merchantNama: "Kantin Al-Barakah",
    nominal: 18000,
    tipe: "debit",
    kategori: "Kantin",
    tanggal: "2024-12-15T09:00:00",
    status: "sukses",
  },
  {
    id: "TRX007",
    santriId: "STR002",
    merchantId: null,
    merchantNama: "Top-up via GoPay",
    nominal: 50000,
    tipe: "kredit",
    kategori: "Top-up",
    tanggal: "2024-12-10T11:00:00",
    status: "sukses",
  },
];

// Sample Hafalan Records
export const hafalanData = [
  {
    id: "HFL001",
    santriId: "STR001",
    ustadzId: "UST001",
    juz: 28,
    halamanMulai: 1,
    halamanSelesai: 5,
    kelancaran: "Lancar",
    tajwid: ["Makhraj Huruf", "Panjang Pendek (Mad)", "Ghunnah"],
    nilai: 85,
    catatan:
      "Perlu perbaikan pada makhraj huruf ra dan qaf. Secara keseluruhan sudah baik.",
    tanggal: "2024-12-14T10:00:00",
  },
  {
    id: "HFL002",
    santriId: "STR001",
    ustadzId: "UST001",
    juz: 28,
    halamanMulai: 6,
    halamanSelesai: 10,
    kelancaran: "Cukup Lancar",
    tajwid: ["Makhraj Huruf", "Panjang Pendek (Mad)"],
    nilai: 78,
    catatan: "Masih perlu latihan untuk ayat-ayat panjang.",
    tanggal: "2024-12-10T10:00:00",
  },
  {
    id: "HFL003",
    santriId: "STR002",
    ustadzId: "UST002",
    juz: 25,
    halamanMulai: 1,
    halamanSelesai: 3,
    kelancaran: "Perlu Bimbingan",
    tajwid: ["Makhraj Huruf"],
    nilai: 65,
    catatan: "Perlu lebih banyak muroja'ah. Semangat terus!",
    tanggal: "2024-12-13T09:00:00",
  },
];

// Sample Notifications
export const notificationData = [
  {
    id: "NTF001",
    userId: "WLI001",
    tipe: "keuangan",
    judul: "Transaksi Berhasil",
    pesan:
      "Ahmad Fauzi melakukan transaksi di Kantin Al-Barakah sebesar Rp 15.000",
    dibaca: false,
    tanggal: "2024-12-15T08:30:00",
  },
  {
    id: "NTF002",
    userId: "WLI001",
    tipe: "akademik",
    judul: "Penilaian Hafalan Baru",
    pesan: "Ahmad Fauzi mendapat nilai 85 untuk hafalan Juz 28 halaman 1-5",
    dibaca: false,
    tanggal: "2024-12-14T10:05:00",
  },
  {
    id: "NTF003",
    userId: "WLI001",
    tipe: "keuangan",
    judul: "Saldo Rendah",
    pesan: "Saldo Fatimah Azzahra tinggal Rp 89.000. Segera lakukan top-up.",
    dibaca: true,
    tanggal: "2024-12-13T08:00:00",
  },
  {
    id: "NTF004",
    userId: "WLI001",
    tipe: "sistem",
    judul: "Jadwal Ujian Hafalan",
    pesan:
      "Ujian hafalan Juz 28 untuk Ahmad Fauzi dijadwalkan pada 20 Desember 2024",
    dibaca: true,
    tanggal: "2024-12-12T09:00:00",
  },
];

// Spending Categories for Charts
export const spendingCategories = [
  { kategori: "Kantin", nominal: 87000, warna: "#1A5D1A", persentase: 45 },
  { kategori: "Buku", nominal: 45000, warna: "#22C55E", persentase: 23 },
  { kategori: "Laundry", nominal: 35000, warna: "#3B82F6", persentase: 18 },
  { kategori: "SPP", nominal: 20000, warna: "#F59E0B", persentase: 10 },
  { kategori: "Lainnya", nominal: 8000, warna: "#6B7280", persentase: 4 },
];

// Jadwal Akademik
export const jadwalData = [
  {
    id: "JDW001",
    santriId: "STR001",
    judul: "Ujian Hafalan Juz 28",
    tanggal: "2024-12-20",
    waktu: "08:00",
    lokasi: "Ruang Tahfidz 1",
    tipe: "ujian",
  },
  {
    id: "JDW002",
    santriId: "STR001",
    judul: "Murojaah Juz 27",
    tanggal: "2024-12-18",
    waktu: "14:00",
    lokasi: "Masjid Utama",
    tipe: "murojaah",
  },
  {
    id: "JDW003",
    santriId: "STR001",
    judul: "Setoran Hafalan Mingguan",
    tanggal: "2024-12-16",
    waktu: "09:00",
    lokasi: "Ruang Tahfidz 1",
    tipe: "setoran",
  },
];

// System Statistics for Admin
export const systemStats = {
  totalSantri: 156,
  santriAktif: 152,
  totalSaldoSistem: 45678000,
  transaksiHariIni: 234,
  topupHariIni: 12,
  nominalTopupHariIni: 2500000,
  santriSaldoRendah: 23,
  rataRataProgressHafalan: 67,
};

// Top-up History
export const topupHistory = [
  {
    id: "TPU001",
    santriId: "STR001",
    nominal: 100000,
    metode: "Transfer Bank - BCA",
    tanggal: "2024-12-13T14:00:00",
    status: "sukses",
    referensi: "VA-8801234567890",
  },
  {
    id: "TPU002",
    santriId: "STR002",
    nominal: 50000,
    metode: "E-Wallet - GoPay",
    tanggal: "2024-12-10T11:00:00",
    status: "sukses",
    referensi: "GOPAY-123456789",
  },
  {
    id: "TPU003",
    santriId: "STR001",
    nominal: 200000,
    metode: "Transfer Bank - Mandiri",
    tanggal: "2024-12-05T09:30:00",
    status: "sukses",
    referensi: "VA-8801234567891",
  },
];
