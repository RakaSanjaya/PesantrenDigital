import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBook,
  FiUsers,
  FiCheckCircle,
  FiAlertCircle,
  FiTrendingUp,
  FiCalendar,
  FiPlus,
  FiChevronRight,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import {
  santriData,
  hafalanData,
  ustadzData,
  jadwalData,
} from "../../data/demoData";
import {
  formatCurrency,
  formatDate,
  getRating,
  getGreeting,
} from "../../utils/helpers";

export default function UstadzDashboard() {
  const ustadz = ustadzData[0];

  // Get santri in ustadz's class
  const classSantri = santriData.filter((s) =>
    ustadz.kelas.includes(s.kelas.split(" ")[0] + " " + s.kelas.split(" ")[1])
  );

  // Calculate class statistics
  const totalSantri = classSantri.length;
  const todayInputCount = 2; // Demo: 2 already inputted today
  const avgProgress = Math.round(
    classSantri.reduce((sum, s) => sum + s.hafalanProgress.persentase, 0) /
      classSantri.length
  );

  // Santri needing attention (progress < 50%)
  const needAttention = classSantri.filter(
    (s) => s.hafalanProgress.persentase < 50
  );

  // Recent hafalan records by this ustadz
  const recentRecords = hafalanData
    .filter((h) => h.ustadzId === ustadz.id)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
    .slice(0, 5);

  // Upcoming schedules
  const upcomingSchedules = jadwalData.slice(0, 3);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar role="ustadz" userName={ustadz.nama} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header userName={ustadz.nama} role="ustadz" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Welcome Banner */}
          <div className="card-custom p-6 mb-6 bg-gradient-to-r from-primary to-green-600 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <p className="text-green-100">{getGreeting()},</p>
                <h1 className="text-2xl font-bold">{ustadz.nama}</h1>
                <p className="text-green-100 mt-1">
                  {ustadz.spesialisasi} • Kelas {ustadz.kelas.join(", ")}
                </p>
              </div>
              <Link
                to="/ustadz/input-hafalan"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary rounded-xl font-semibold hover:bg-green-50 transition-all"
              >
                <FiPlus className="w-5 h-5" />
                Input Hafalan
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="stat-card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <FiUsers className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-800">{totalSantri}</p>
              <p className="text-sm text-gray-500">Total Santri</p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <FiCheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {todayInputCount}/{totalSantri}
              </p>
              <p className="text-sm text-gray-500">Input Hari Ini</p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <FiTrendingUp className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-800">{avgProgress}%</p>
              <p className="text-sm text-gray-500">Rata-rata Progress</p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <FiAlertCircle className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {needAttention.length}
              </p>
              <p className="text-sm text-gray-500">Perlu Perhatian</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Santri List */}
            <div className="card-custom p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">
                  Daftar Santri Kelas
                </h3>
                <Link
                  to="/ustadz/report"
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  Lihat Semua <FiChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-3">
                {classSantri.map((santri) => {
                  const progress = santri.hafalanProgress;
                  return (
                    <Link
                      key={santri.id}
                      to={`/ustadz/input-hafalan?santri=${santri.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <img
                        src={santri.foto}
                        alt={santri.nama}
                        className="w-12 h-12 rounded-full bg-gray-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 truncate">
                          {santri.nama}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                progress.persentase >= 75
                                  ? "bg-green-500"
                                  : progress.persentase >= 50
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                              style={{ width: `${progress.persentase}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 w-10">
                            {progress.persentase}%
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-800">
                          Juz {progress.currentJuz}
                        </p>
                        <p className="text-xs text-gray-500">
                          {progress.hafalanHalaman} hal
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Santri Perlu Perhatian */}
              {needAttention.length > 0 && (
                <div className="card-custom p-5 border-l-4 border-orange-500">
                  <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FiAlertCircle className="w-5 h-5 text-orange-500" />
                    Perlu Perhatian Khusus
                  </h3>
                  <div className="space-y-3">
                    {needAttention.map((santri) => (
                      <div
                        key={santri.id}
                        className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg"
                      >
                        <img
                          src={santri.foto}
                          alt={santri.nama}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">
                            {santri.nama}
                          </p>
                          <p className="text-xs text-orange-600">
                            Progress: {santri.hafalanProgress.persentase}% (di
                            bawah 50%)
                          </p>
                        </div>
                        <Link
                          to={`/ustadz/input-hafalan?santri=${santri.id}`}
                          className="px-3 py-1.5 bg-orange-500 text-white text-xs font-medium rounded-lg hover:bg-orange-600"
                        >
                          Input
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Records */}
              <div className="card-custom p-5">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Input Hafalan Terakhir
                </h3>
                <div className="space-y-3">
                  {recentRecords.map((record) => {
                    const santri = santriData.find(
                      (s) => s.id === record.santriId
                    );
                    const rating = getRating(record.nilai);
                    return (
                      <div
                        key={record.id}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <img
                          src={santri?.foto}
                          alt={santri?.nama}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">
                            {santri?.nama}
                          </p>
                          <p className="text-xs text-gray-500">
                            Juz {record.juz}, Hal. {record.halamanMulai}-
                            {record.halamanSelesai}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">
                            {record.nilai}
                          </p>
                          <span
                            className={`text-xs ${rating.badge} px-2 py-0.5 rounded-full`}
                          >
                            {rating.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Schedule */}
              <div className="card-custom p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">
                    Jadwal Mendatang
                  </h3>
                  <Link
                    to="/ustadz/jadwal"
                    className="text-sm text-primary hover:underline"
                  >
                    Lihat Semua
                  </Link>
                </div>
                <div className="space-y-3">
                  {upcomingSchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          schedule.tipe === "ujian"
                            ? "bg-red-100"
                            : schedule.tipe === "murojaah"
                            ? "bg-blue-100"
                            : "bg-green-100"
                        }`}
                      >
                        <FiCalendar
                          className={`w-5 h-5 ${
                            schedule.tipe === "ujian"
                              ? "text-red-600"
                              : schedule.tipe === "murojaah"
                              ? "text-blue-600"
                              : "text-green-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">
                          {schedule.judul}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(schedule.tanggal, "short")} •{" "}
                          {schedule.waktu}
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
    </div>
  );
}
