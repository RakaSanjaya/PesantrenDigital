import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiUsers,
  FiCreditCard,
  FiDollarSign,
  FiBook,
  FiTrendingUp,
  FiAlertCircle,
  FiShoppingBag,
  FiFileText,
  FiSettings,
  FiDownload,
  FiCalendar,
} from "react-icons/fi";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import {
  systemStats,
  santriData,
  transactionData,
  merchantData,
} from "../../data/demoData";
import { formatCurrency, formatDate } from "../../utils/helpers";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const quickLinks = [
  {
    label: "Data Santri",
    icon: FiUsers,
    path: "/admin/santri",
    color: "bg-blue-100 text-blue-700",
  },
  {
    label: "Data Wali",
    icon: FiUsers,
    path: "/admin/wali",
    color: "bg-purple-100 text-purple-700",
  },
  {
    label: "Merchant",
    icon: FiShoppingBag,
    path: "/admin/merchant",
    color: "bg-orange-100 text-orange-700",
  },
  {
    label: "Lap. Keuangan",
    icon: FiDollarSign,
    path: "/admin/laporan-keuangan",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    label: "Lap. Akademik",
    icon: FiBook,
    path: "/admin/laporan-akademik",
    color: "bg-pink-100 text-pink-700",
  },
  {
    label: "System Logs",
    icon: FiFileText,
    path: "/admin/logs",
    color: "bg-slate-200 text-slate-700",
  },
];

export default function AdminDashboard() {
  const [dateRange, setDateRange] = useState("week");

  // Cash flow chart data
  const cashFlowData = {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    datasets: [
      {
        label: "Transaksi Masuk",
        data: [450000, 380000, 520000, 410000, 650000, 280000, 180000],
        borderColor: "#059669",
        backgroundColor: "rgba(5, 150, 105, 0.1)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Transaksi Keluar",
        data: [320000, 280000, 410000, 350000, 480000, 220000, 150000],
        borderColor: "#DC2626",
        backgroundColor: "rgba(220, 38, 38, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { usePointStyle: true, padding: 20, color: "#334155" },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatCurrency(value, false),
          color: "#64748B",
        },
        grid: { color: "#E2E8F0" },
      },
      x: {
        ticks: { color: "#64748B" },
        grid: { display: false },
      },
    },
  };

  // Top merchants data
  const topMerchants = [
    { name: "Kantin Al-Barakah", transactions: 156, amount: 2340000 },
    { name: "Koperasi Santri", transactions: 89, amount: 1560000 },
    { name: "Laundry An-Nuur", transactions: 45, amount: 890000 },
  ];

  // Category breakdown
  const categoryData = {
    labels: ["Kantin", "Koperasi", "Laundry", "SPP", "Lainnya"],
    datasets: [
      {
        data: [45, 25, 15, 10, 5],
        backgroundColor: [
          "#059669",
          "#10B981",
          "#3B82F6",
          "#F59E0B",
          "#64748B",
        ],
        borderWidth: 0,
      },
    ],
  };

  // Recent activities
  const recentActivities = [
    {
      type: "topup",
      message: "Ahmad Fauzi melakukan top-up Rp 100.000",
      time: "5 menit lalu",
    },
    {
      type: "transaction",
      message: "Transaksi di Kantin Al-Barakah Rp 15.000",
      time: "12 menit lalu",
    },
    {
      type: "user",
      message: "Santri baru terdaftar: Muhammad Ali",
      time: "1 jam lalu",
    },
    {
      type: "system",
      message: "Backup database otomatis berhasil",
      time: "2 jam lalu",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar role="admin" userName="Administrator" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header userName="Administrator" role="admin" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Dashboard Admin
              </h1>
              <p className="text-slate-500 font-medium">
                Selamat datang di panel administrasi
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-primary text-slate-700 bg-white"
              >
                <option value="today">Hari Ini</option>
                <option value="week">Minggu Ini</option>
                <option value="month">Bulan Ini</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200">
                <FiDownload className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="card-custom p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
                  <FiUsers className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2 py-1 rounded-full border border-emerald-200">
                  +12%
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {systemStats.totalSantri}
              </p>
              <p className="text-sm text-slate-500 font-medium">
                Total Santri Aktif
              </p>
            </div>

            <div className="card-custom p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
                  <FiDollarSign className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {formatCurrency(systemStats.totalSaldoSistem)}
              </p>
              <p className="text-sm text-slate-500 font-medium">
                Total Saldo Sistem
              </p>
            </div>

            <div className="card-custom p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center border border-purple-100">
                  <FiCreditCard className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2 py-1 rounded-full border border-emerald-200">
                  +8%
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {systemStats.transaksiHariIni}
              </p>
              <p className="text-sm text-slate-500 font-medium">
                Transaksi Hari Ini
              </p>
            </div>

            <div className="card-custom p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center border border-orange-100">
                  <FiAlertCircle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {systemStats.santriSaldoRendah}
              </p>
              <p className="text-sm text-slate-500 font-medium">
                Saldo Rendah (&lt;50rb)
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="card-custom p-4 text-center hover:shadow-lg hover:border-primary/20 transition-all group"
                >
                  <div
                    className={`w-12 h-12 mx-auto rounded-xl ${link.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-sm`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-slate-700 group-hover:text-primary transition-colors">
                    {link.label}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cash Flow Chart */}
            <div className="lg:col-span-2 card-custom p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 text-lg">
                  Aliran Transaksi
                </h3>
                <div className="flex items-center gap-4 text-sm font-medium">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-3 h-3 rounded-full bg-emerald-600" />
                    Masuk
                  </span>
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="w-3 h-3 rounded-full bg-red-600" />
                    Keluar
                  </span>
                </div>
              </div>
              <div className="h-64">
                <Line data={cashFlowData} options={chartOptions} />
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="card-custom p-5">
              <h3 className="font-bold text-slate-900 text-lg mb-4">
                Kategori Transaksi
              </h3>
              <div className="h-48">
                <Doughnut
                  data={categoryData}
                  options={{
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: {
                          usePointStyle: true,
                          padding: 10,
                          font: { size: 11, weight: "bold" },
                          color: "#334155",
                        },
                      },
                    },
                    cutout: "60%",
                    maintainAspectRatio: false,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            {/* Top Merchants */}
            <div className="card-custom p-5">
              <h3 className="font-bold text-slate-900 text-lg mb-4">
                Top Merchant
              </h3>
              <div className="space-y-4">
                {topMerchants.map((merchant, idx) => (
                  <div
                    key={merchant.name}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm ${
                        idx === 0
                          ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
                          : idx === 1
                          ? "bg-slate-100 text-slate-700 border border-slate-200"
                          : "bg-orange-100 text-orange-700 border border-orange-200"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800">
                        {merchant.name}
                      </p>
                      <p className="text-sm text-slate-500 font-medium">
                        {merchant.transactions} transaksi
                      </p>
                    </div>
                    <p className="font-bold text-emerald-600">
                      {formatCurrency(merchant.amount)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card-custom p-5">
              <h3 className="font-bold text-slate-900 text-lg mb-4">
                Aktivitas Terbaru
              </h3>
              <div className="space-y-4">
                {recentActivities.map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 relative pb-4 border-l-2 border-slate-100 pl-4 last:border-0 last:pb-0"
                  >
                    <div
                      className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white ${
                        activity.type === "topup"
                          ? "bg-emerald-500"
                          : activity.type === "transaction"
                          ? "bg-blue-500"
                          : activity.type === "user"
                          ? "bg-purple-500"
                          : "bg-slate-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {activity.message}
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/admin/logs"
                className="block mt-4 text-center text-sm font-bold text-primary hover:text-emerald-800 hover:underline"
              >
                Lihat semua aktivitas
              </Link>
            </div>
          </div>

          {/* System Status */}
          <div className="grid lg:grid-cols-4 gap-4 mt-6">
            <div className="card-custom p-4 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Server Status
                </p>
                <p className="text-xs text-slate-500 font-medium">
                  Online & Healthy
                </p>
              </div>
            </div>
            <div className="card-custom p-4 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <div>
                <p className="text-sm font-bold text-slate-900">RFID Reader</p>
                <p className="text-xs text-slate-500 font-medium">
                  3/3 Connected
                </p>
              </div>
            </div>
            <div className="card-custom p-4 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Payment Gateway
                </p>
                <p className="text-xs text-slate-500 font-medium">Active</p>
              </div>
            </div>
            <div className="card-custom p-4 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <div>
                <p className="text-sm font-bold text-slate-900">Last Backup</p>
                <p className="text-xs text-slate-500 font-medium">
                  2 jam yang lalu
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
