import { useState } from "react";
import {
  FiDownload,
  FiTrendingUp,
  FiBook,
  FiUsers,
  FiAward,
} from "react-icons/fi";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { santriData, hafalanData } from "../../data/demoData";
import { getRating } from "../../utils/helpers";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function LaporanAkademik() {
  const [periode, setPeriode] = useState("semester");
  const avgProgress = Math.round(
    santriData.reduce((s, i) => s + i.hafalanProgress.persentase, 0) /
      santriData.length
  );
  const avgNilai = Math.round(
    hafalanData.reduce((s, h) => s + h.nilai, 0) / hafalanData.length
  );

  const progressTrend = {
    labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
    datasets: [
      {
        label: "Rata-rata Nilai",
        data: [72, 74, 76, 78, 80, 82],
        borderColor: "#059669",
        backgroundColor: "rgba(5,150,105,0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const distributionData = {
    labels: ["Sangat Baik", "Baik", "Perlu Bimbingan"],
    datasets: [
      {
        data: [2, 1, 1],
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
        borderWidth: 0,
      },
    ],
  };

  const topPerformers = [...santriData]
    .sort((a, b) => b.hafalanProgress.persentase - a.hafalanProgress.persentase)
    .slice(0, 5);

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
              <h1 className="text-2xl font-bold text-gray-800">
                Laporan Akademik
              </h1>
              <p className="text-gray-500">Analisis progress hafalan</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium">
              <FiDownload className="w-4 h-4" />
              Export
            </button>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Rata-rata Progress</p>
              <p className="text-2xl font-bold text-green-600">
                {avgProgress}%
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Rata-rata Nilai</p>
              <p className="text-2xl font-bold text-blue-600">{avgNilai}</p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Setoran</p>
              <p className="text-2xl font-bold text-purple-600">
                {hafalanData.length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Santri Aktif</p>
              <p className="text-2xl font-bold text-orange-600">
                {santriData.length}
              </p>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card-custom p-5">
              <h3 className="font-semibold mb-4">Tren Nilai</h3>
              <div className="h-64">
                <Line
                  data={progressTrend}
                  options={{ responsive: true, maintainAspectRatio: false }}
                />
              </div>
            </div>
            <div className="card-custom p-5">
              <h3 className="font-semibold mb-4">Distribusi</h3>
              <div className="h-48">
                <Doughnut
                  data={distributionData}
                  options={{ cutout: "60%", maintainAspectRatio: false }}
                />
              </div>
            </div>
          </div>
          <div className="card-custom p-5 mt-6">
            <h3 className="font-semibold mb-4">Top 5 Santri</h3>
            <div className="space-y-3">
              {topPerformers.map((s, i) => (
                <div key={s.id} className="flex items-center gap-4">
                  <span className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </span>
                  <img src={s.foto} className="w-9 h-9 rounded-full" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{s.nama}</p>
                  </div>
                  <p className="font-bold text-primary">
                    {s.hafalanProgress.persentase}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
