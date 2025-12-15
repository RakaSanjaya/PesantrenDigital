import { useState } from "react";
import {
  FiSearch,
  FiFilter,
  FiDownload,
  FiAlertCircle,
  FiCheckCircle,
  FiInfo,
  FiDatabase,
  FiUser,
  FiCreditCard,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { formatDate } from "../../utils/helpers";

const logTypes = {
  info: { icon: FiInfo, color: "bg-blue-100 text-blue-600" },
  success: { icon: FiCheckCircle, color: "bg-green-100 text-green-600" },
  warning: { icon: FiAlertCircle, color: "bg-yellow-100 text-yellow-600" },
  error: { icon: FiAlertCircle, color: "bg-red-100 text-red-600" },
};

const sampleLogs = [
  {
    id: 1,
    tipe: "success",
    pesan: "Transaksi berhasil - Ahmad Fauzi di Kantin Al-Barakah",
    waktu: "2024-12-15T07:30:00",
    kategori: "transaksi",
  },
  {
    id: 2,
    tipe: "info",
    pesan: "User login - admin@pesantren.id",
    waktu: "2024-12-15T07:25:00",
    kategori: "auth",
  },
  {
    id: 3,
    tipe: "success",
    pesan: "Top up berhasil - Fatimah Azzahra Rp 100.000",
    waktu: "2024-12-15T07:20:00",
    kategori: "topup",
  },
  {
    id: 4,
    tipe: "info",
    pesan: "Backup database otomatis selesai",
    waktu: "2024-12-15T07:00:00",
    kategori: "system",
  },
  {
    id: 5,
    tipe: "warning",
    pesan: "Saldo rendah - Muhammad Rizki (Rp 15.000)",
    waktu: "2024-12-15T06:45:00",
    kategori: "alert",
  },
  {
    id: 6,
    tipe: "success",
    pesan: "Kartu RFID baru terdaftar - RFID-2024-005",
    waktu: "2024-12-15T06:30:00",
    kategori: "kartu",
  },
  {
    id: 7,
    tipe: "info",
    pesan: "Shift merchant dibuka - Kantin Al-Barakah",
    waktu: "2024-12-15T06:00:00",
    kategori: "merchant",
  },
  {
    id: 8,
    tipe: "error",
    pesan: "Gagal koneksi ke payment gateway (retry 3x)",
    waktu: "2024-12-14T23:45:00",
    kategori: "system",
  },
];

export default function SystemLogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTipe, setFilterTipe] = useState("semua");
  const [filterKategori, setFilterKategori] = useState("semua");

  const filteredLogs = sampleLogs.filter((log) => {
    const matchSearch = log.pesan
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchTipe = filterTipe === "semua" || log.tipe === filterTipe;
    const matchKategori =
      filterKategori === "semua" || log.kategori === filterKategori;
    return matchSearch && matchTipe && matchKategori;
  });

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <Sidebar role="admin" userName="Administrator" />
      </div>
      <div className="flex-1 flex flex-col">
        <Header userName="Administrator" role="admin" />
        <main className="flex-1 p-4 lg:p-6">
          <div className="flex justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">System Logs</h1>
              <p className="text-gray-500">Aktivitas dan riwayat sistem</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium">
              <FiDownload className="w-4 h-4" />
              Export
            </button>
          </div>

          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari log..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <select
              value={filterTipe}
              onChange={(e) => setFilterTipe(e.target.value)}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm"
            >
              <option value="semua">Semua Tipe</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm"
            >
              <option value="semua">Semua Kategori</option>
              <option value="transaksi">Transaksi</option>
              <option value="auth">Auth</option>
              <option value="topup">Top Up</option>
              <option value="system">System</option>
            </select>
          </div>

          <div className="card-custom overflow-hidden">
            <div className="space-y-0">
              {filteredLogs.map((log) => {
                const { icon: Icon, color } =
                  logTypes[log.tipe] || logTypes.info;
                return (
                  <div
                    key={log.id}
                    className="flex items-center gap-4 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{log.pesan}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDate(log.waktu, "long")}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                      {log.kategori}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
