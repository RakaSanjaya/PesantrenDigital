import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPlus,
  FiCreditCard,
  FiClock,
  FiBook,
  FiMoreHorizontal,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiCheckCircle,
} from "react-icons/fi";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import {
  santriData,
  transactionData,
  spendingCategories,
  jadwalData,
  hafalanData,
} from "../../data/demoData";
import {
  formatCurrency,
  formatRelativeTime,
  getGreeting,
} from "../../utils/helpers";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [selectedSantriId, setSelectedSantriId] = useState(santriData[0].id);
  const currentSantri =
    santriData.find((s) => s.id === selectedSantriId) || santriData[0];

  // Filter data for selected santri
  const recentTransactions = transactionData
    .filter((t) => t.santriId === currentSantri.id)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
    .slice(0, 4);

  const spendingData = {
    labels: spendingCategories.map((c) => c.kategori),
    datasets: [
      {
        data: spendingCategories.map((c) => c.persentase),
        backgroundColor: [
          "#059669",
          "#10B981",
          "#F59E0B",
          "#64748B",
          "#94A3B8",
        ],
        borderWidth: 0,
      },
    ],
  };

  const hafalanStats = currentSantri.hafalanProgress;
  const recentHafalan = hafalanData
    .filter((h) => h.santriId === currentSantri.id)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))[0];

  const upcomingJadwal = jadwalData.slice(0, 3);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar (Desktop) */}
      <div className="hidden lg:block">
        <Sidebar role="wali" userName="Bpk. Raka Sanjaya" />
      </div>

      <div className="flex-1 flex flex-col pb-20 lg:pb-0">
        <Header userName="Bpk. Raka Sanjaya" role="wali" />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {/* Santri Selector & Greeting */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 slide-up">
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-900 font-heading">
                {getGreeting()}, Pak Raka
              </h1>
              <p className="text-slate-600 font-medium mt-1">
                Pantau aktivitas putra-putri Anda hari ini
              </p>
            </div>

            {santriData.length > 1 && (
              <div className="flex gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
                {santriData.map((santri) => (
                  <button
                    key={santri.id}
                    onClick={() => setSelectedSantriId(santri.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      selectedSantriId === santri.id
                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    {santri.nama.split(" ")[0]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-6 lg:space-y-8">
              {/* Main Balance Card - Light Design */}
              <div className="relative overflow-hidden rounded-[2rem] bg-white border-2 border-emerald-200 p-8 shadow-xl slide-up group">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-200 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-50 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl p-1 bg-emerald-100 border-2 border-emerald-200">
                        <img
                          src={currentSantri.foto}
                          alt={currentSantri.nama}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-600 rounded-full border-4 border-white flex items-center justify-center shadow-md">
                        <FiCheckCircle className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div>
                      <p className="text-slate-600 text-sm font-bold mb-1 tracking-wide uppercase">
                        Total Saldo Aktif
                      </p>
                      <h2 className="text-4xl font-bold font-heading tracking-tight text-slate-900">
                        {formatCurrency(currentSantri.saldo)}
                      </h2>
                      <p className="text-slate-600 text-sm mt-1 font-bold">
                        {currentSantri.nama} • {currentSantri.kelas}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/wali/topup"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-xl"
                  >
                    <FiPlus className="w-5 h-5" />
                    Isi Saldo
                  </Link>
                </div>
              </div>

              {/* Quick Actions Grid */}
              <div
                className="grid grid-cols-4 gap-3 lg:gap-4 slide-up"
                style={{ animationDelay: "0.1s" }}
              >
                {[
                  {
                    label: "Isi Saldo",
                    icon: FiCreditCard,
                    color: "text-emerald-700",
                    bg: "bg-emerald-50",
                    path: "/wali/topup",
                  },
                  {
                    label: "Riwayat",
                    icon: FiClock,
                    color: "text-blue-700",
                    bg: "bg-blue-50",
                    path: "/wali/riwayat",
                  },
                  {
                    label: "Hafalan",
                    icon: FiBook,
                    color: "text-purple-700",
                    bg: "bg-purple-50",
                    path: "/wali/hafalan",
                  },
                  {
                    label: "Lainnya",
                    icon: FiMoreHorizontal,
                    color: "text-slate-700",
                    bg: "bg-slate-50",
                    path: "/wali/menu",
                  },
                ].map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={idx}
                      to={action.path}
                      className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all group"
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl ${action.bg} flex items-center justify-center transition-colors group-hover:scale-110 duration-200 shadow-inner`}
                      >
                        <Icon className={`w-6 h-6 ${action.color}`} />
                      </div>
                      <span className="text-xs font-bold text-slate-700 group-hover:text-primary transition-colors">
                        {action.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Latest Transactions */}
              <div
                className="card-custom p-6 lg:p-8 slide-up"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900">
                    Transaksi Terakhir
                  </h3>
                  <Link
                    to="/wali/riwayat"
                    className="text-sm font-bold text-primary hover:text-emerald-800 hover:underline"
                  >
                    Lihat Semua
                  </Link>
                </div>
                <div className="space-y-4">
                  {recentTransactions.map((trx) => (
                    <div
                      key={trx.id}
                      className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200 group"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                            trx.tipe === "kredit"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-rose-50 text-rose-600"
                          } group-hover:scale-110 transition-transform shadow-sm`}
                        >
                          {trx.tipe === "kredit" ? (
                            <FiArrowDownLeft className="w-5 h-5" />
                          ) : (
                            <FiArrowUpRight className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">
                            {trx.merchantNama || "Top Up Saldo"}
                          </p>
                          <p className="text-xs text-slate-500 font-semibold mt-0.5">
                            {formatRelativeTime(trx.tanggal)}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-bold text-base ${
                          trx.tipe === "kredit"
                            ? "text-emerald-600"
                            : "text-slate-900"
                        }`}
                      >
                        {trx.tipe === "kredit" ? "+" : "-"}
                        {formatCurrency(trx.nominal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Academic */}
            <div
              className="space-y-6 lg:space-y-8 slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              {/* Spending Chart */}
              <div className="card-custom p-6 lg:p-8 bg-white border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6">
                  Statistik Pengeluaran
                </h3>
                <div className="relative h-48 flex items-center justify-center">
                  <Doughnut
                    data={spendingData}
                    options={{
                      cutout: "75%",
                      plugins: { legend: { display: false } },
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-3xl font-bold text-slate-900">
                      45%
                    </span>
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                      Kantin
                    </span>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {spendingCategories.map((cat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-sm font-bold text-slate-800"
                    >
                      <span
                        className="w-3 h-3 rounded-full shadow-sm"
                        style={{
                          backgroundColor:
                            spendingData.datasets[0].backgroundColor[i],
                        }}
                      />
                      {cat.kategori}
                    </div>
                  ))}
                </div>
              </div>

              {/* Hafalan Progress */}
              <div className="card-custom p-6 lg:p-8 bg-white border-2 border-emerald-200 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
                    <FiBook className="w-5 h-5 text-emerald-600" /> Hafalan
                    Quran
                  </h3>
                  <span className="px-3 py-1.5 bg-emerald-600 rounded-lg text-xs font-bold text-white shadow-md">
                    Juz {hafalanStats.currentJuz}
                  </span>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-700">
                      Progress Juz {hafalanStats.currentJuz}
                    </span>
                    <span className="text-emerald-700">
                      {hafalanStats.persentase}%
                    </span>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${hafalanStats.persentase}%` }}
                    />
                  </div>
                </div>

                {recentHafalan && (
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200 hover:border-emerald-300 transition-colors cursor-pointer">
                    <p className="text-sm text-slate-600 mb-2 font-bold">
                      Setoran Terakhir (
                      {formatRelativeTime(recentHafalan.tanggal)})
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-slate-900 text-xl">
                        Hal. {recentHafalan.halamanMulai}-
                        {recentHafalan.halamanSelesai}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold bg-emerald-600 text-white px-4 py-1.5 rounded-lg shadow-md">
                          {recentHafalan.nilai}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Upcoming Schedule */}
              <div className="card-custom p-6 lg:p-8 relative overflow-hidden">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Jadwal Mendatang
                </h3>
                <div className="space-y-4 relative z-10">
                  {upcomingJadwal.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-4 items-start group p-2 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex flex-col items-center bg-white rounded-xl p-2 min-w-[3.5rem] border border-slate-200 group-hover:border-rose-200 transition-colors shadow-sm">
                        <span className="text-xs font-bold text-rose-500 uppercase">
                          {new Date(item.tanggal).toLocaleString("id-ID", {
                            month: "short",
                          })}
                        </span>
                        <span className="text-xl font-bold text-slate-800">
                          {new Date(item.tanggal).getDate()}
                        </span>
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-slate-800 group-hover:text-primary transition-colors">
                          {item.judul}
                        </h4>
                        <p className="text-sm text-slate-500 mt-0.5 font-medium">
                          {item.waktu}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        <BottomNav />
      </div>
    </div>
  );
}
