import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiDownload,
  FiCalendar,
  FiTrendingUp,
  FiTrendingDown,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiFilter,
} from "react-icons/fi";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import {
  transactionData,
  merchantData,
  santriData,
  topupHistory,
} from "../../data/demoData";
import { formatCurrency, formatDate } from "../../utils/helpers";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function LaporanKeuangan() {
  const [periode, setPeriode] = useState("bulan");
  const [bulan, setBulan] = useState("12");
  const [tahun, setTahun] = useState("2024");

  // Calculate totals
  const totalMasuk = topupHistory.reduce((sum, t) => sum + t.nominal, 0);
  const totalKeluar = transactionData
    .filter((t) => t.tipe === "debit")
    .reduce((sum, t) => sum + t.nominal, 0);
  const saldoBersih = santriData.reduce((sum, s) => sum + s.saldo, 0);

  // Monthly trend data
  const trendData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Ags",
      "Sep",
      "Okt",
      "Nov",
      "Des",
    ],
    datasets: [
      {
        label: "Top Up",
        data: [
          2500000, 1800000, 3200000, 2100000, 2800000, 3500000, 2900000,
          3100000, 2700000, 3800000, 4200000, 3600000,
        ],
        borderColor: "#10B981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Pengeluaran",
        data: [
          2100000, 1500000, 2800000, 1900000, 2400000, 3100000, 2500000,
          2700000, 2300000, 3200000, 3800000, 3100000,
        ],
        borderColor: "#EF4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Merchant revenue data
  const merchantRevenueData = {
    labels: merchantData.map((m) => m.nama),
    datasets: [
      {
        data: [2340000, 1560000, 890000],
        backgroundColor: ["#059669", "#10B981", "#34D399"],
        borderWidth: 0,
      },
    ],
  };

  // Category breakdown
  const categoryData = {
    labels: ["Kantin", "Koperasi", "Laundry", "SPP", "Lainnya"],
    datasets: [
      {
        label: "Pengeluaran",
        data: [4500000, 2500000, 1500000, 1000000, 500000],
        backgroundColor: [
          "#059669",
          "#10B981",
          "#3B82F6",
          "#F59E0B",
          "#6B7280",
        ],
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { usePointStyle: true, padding: 20 },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (v) => formatCurrency(v, false) },
      },
    },
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <Sidebar role="admin" userName="Administrator" />
      </div>

      <div className="flex-1 flex flex-col">
        <Header userName="Administrator" role="admin" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Laporan Keuangan
              </h1>
              <p className="text-gray-500">Analisis transaksi dan pendapatan</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={bulan}
                onChange={(e) => setBulan(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              >
                {[
                  "Januari",
                  "Februari",
                  "Maret",
                  "April",
                  "Mei",
                  "Juni",
                  "Juli",
                  "Agustus",
                  "September",
                  "Oktober",
                  "November",
                  "Desember",
                ].map((m, i) => (
                  <option key={i} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              >
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-green-700">
                <FiDownload className="w-4 h-4" />
                Export PDF
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card-custom p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <FiArrowDownLeft className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500">Total Top Up</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(totalMasuk)}
              </p>
            </div>
            <div className="card-custom p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                  <FiArrowUpRight className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500">Total Pengeluaran</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(totalKeluar)}
              </p>
            </div>
            <div className="card-custom p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FiTrendingUp className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500">Saldo Bersih</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(saldoBersih)}
              </p>
            </div>
            <div className="card-custom p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FiCalendar className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500">Transaksi Bulan Ini</p>
              <p className="text-2xl font-bold text-purple-600">
                {transactionData.length}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Trend Chart */}
            <div className="lg:col-span-2 card-custom p-5">
              <h3 className="font-semibold text-gray-800 mb-4">
                Tren Keuangan Tahunan
              </h3>
              <div className="h-72">
                <Line data={trendData} options={chartOptions} />
              </div>
            </div>

            {/* Merchant Revenue */}
            <div className="card-custom p-5">
              <h3 className="font-semibold text-gray-800 mb-4">
                Pendapatan per Merchant
              </h3>
              <div className="h-48">
                <Doughnut
                  data={merchantRevenueData}
                  options={{
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: { usePointStyle: true },
                      },
                    },
                    cutout: "60%",
                    maintainAspectRatio: false,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Category Chart */}
          <div className="card-custom p-5 mt-6">
            <h3 className="font-semibold text-gray-800 mb-4">
              Pengeluaran per Kategori
            </h3>
            <div className="h-64">
              <Bar
                data={categoryData}
                options={{
                  ...chartOptions,
                  indexAxis: "y",
                  plugins: { legend: { display: false } },
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
