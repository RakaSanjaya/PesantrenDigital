import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiBook,
  FiAward,
  FiClock,
  FiChevronDown,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { santriData, hafalanData, waliData } from "../../data/demoData";
import { formatCurrency, formatDate, getRating } from "../../utils/helpers";

export default function ProgressHafalan() {
  const [selectedSantri, setSelectedSantri] = useState(0);
  const [expandedJuz, setExpandedJuz] = useState(null);

  const wali = waliData[0];
  const santriList = santriData.filter((s) => wali.santriIds.includes(s.id));
  const currentSantri = santriList[selectedSantri];

  // Get hafalan records for current santri
  const santriHafalan = hafalanData
    .filter((h) => h.santriId === currentSantri.id)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

  // Calculate overall progress (simplified)
  const totalJuz = 30;
  const completedJuz = Math.floor(
    (currentSantri.hafalanProgress.currentJuz *
      currentSantri.hafalanProgress.persentase) /
      100
  );

  // Generate juz progress data
  const juzProgress = Array.from({ length: 30 }, (_, i) => {
    const juzNumber = i + 1;
    let status = "belum";
    let percentage = 0;

    if (juzNumber < currentSantri.hafalanProgress.currentJuz) {
      status = "selesai";
      percentage = 100;
    } else if (juzNumber === currentSantri.hafalanProgress.currentJuz) {
      status = "sedang";
      percentage = currentSantri.hafalanProgress.persentase;
    }

    return { juz: juzNumber, status, percentage };
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <Sidebar role="wali" userName={wali.nama} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header userName={wali.nama} role="wali" />

        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Link
              to="/wali"
              className="p-2 rounded-lg hover:bg-slate-200 text-slate-700"
            >
              <FiArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">
              Progress Hafalan Quran
            </h1>
          </div>

          {/* Santri Selector */}
          {santriList.length > 1 && (
            <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
              {santriList.map((santri, idx) => (
                <button
                  key={santri.id}
                  onClick={() => setSelectedSantri(idx)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all min-w-fit shadow-sm ${
                    idx === selectedSantri
                      ? "bg-primary text-white border-primary shadow-primary/20"
                      : "bg-white border-slate-200 hover:border-primary text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <img
                    src={santri.foto}
                    alt={santri.nama}
                    className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200"
                  />
                  <div className="text-left">
                    <p
                      className={`font-bold text-sm ${
                        idx === selectedSantri ? "text-white" : "text-slate-800"
                      }`}
                    >
                      {santri.nama}
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        idx === selectedSantri
                          ? "text-emerald-100"
                          : "text-slate-500"
                      }`}
                    >
                      {santri.kelas}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Overall Progress Card */}
          <div className="card-custom p-6 mb-6 bg-white border-2 border-emerald-200 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
                <FiBook className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                  {currentSantri.nama}
                </h3>
                <p className="text-slate-600 font-bold">
                  {currentSantri.kelas}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-slate-900">
                  {currentSantri.hafalanProgress.currentJuz}
                </p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Juz Saat Ini
                </p>
              </div>
              <div className="text-center border-x border-slate-200">
                <p className="text-4xl font-bold text-slate-900">
                  {currentSantri.hafalanProgress.hafalanHalaman}
                </p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Halaman
                </p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-emerald-600">
                  {currentSantri.hafalanProgress.persentase}%
                </p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Progress Juz
                </p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">
                  Progress Juz {currentSantri.hafalanProgress.currentJuz}
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  {currentSantri.hafalanProgress.persentase}%
                </span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500"
                  style={{
                    width: `${currentSantri.hafalanProgress.persentase}%`,
                  }}
                />
              </div>
              <p className="text-xs font-bold text-slate-500 mt-2">
                Target selesai:{" "}
                {formatDate(
                  currentSantri.hafalanProgress.targetSelesai,
                  "full"
                )}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Juz Progress Grid */}
            <div className="card-custom p-5">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">
                Progress Per Juz
              </h3>

              <div className="grid grid-cols-6 gap-2">
                {juzProgress.map((item) => (
                  <button
                    key={item.juz}
                    onClick={() =>
                      setExpandedJuz(expandedJuz === item.juz ? null : item.juz)
                    }
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-bold transition-all shadow-sm border ${
                      item.status === "selesai"
                        ? "bg-emerald-500 text-white border-emerald-600"
                        : item.status === "sedang"
                        ? "bg-amber-400 text-amber-950 border-amber-500"
                        : "bg-slate-100 text-slate-400 border-slate-200"
                    } ${
                      expandedJuz === item.juz
                        ? "ring-2 ring-primary ring-offset-2"
                        : "hover:scale-105"
                    }`}
                    title={`Juz ${item.juz}: ${item.percentage}%`}
                  >
                    <span className="text-sm">{item.juz}</span>
                    {item.status === "selesai" && (
                      <FiAward className="w-3 h-3 mt-0.5" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-emerald-500 border border-emerald-600 shadow-sm" />
                  <span className="text-xs font-bold text-slate-600">
                    Selesai
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-amber-400 border border-amber-500 shadow-sm" />
                  <span className="text-xs font-bold text-slate-600">
                    Sedang
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-slate-100 border border-slate-200 shadow-sm" />
                  <span className="text-xs font-bold text-slate-600">
                    Belum
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Assessments */}
            <div className="card-custom p-5">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">
                Riwayat Penilaian
              </h3>

              <div className="space-y-4">
                {santriHafalan.length > 0 ? (
                  santriHafalan.map((record) => {
                    const rating = getRating(record.nilai);
                    return (
                      <div
                        key={record.id}
                        className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-bold text-slate-800 text-base">
                              Juz {record.juz}, Hal. {record.halamanMulai}-
                              {record.halamanSelesai}
                            </p>
                            <p className="text-xs font-semibold text-slate-500 mt-1">
                              {formatDate(record.tanggal, "full")}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              {record.nilai}
                            </p>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-bold border ${rating.badge} border-current border-opacity-20`}
                            >
                              {rating.label}
                            </span>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-xs font-bold text-slate-500 mb-1">
                            Kelancaran:
                          </p>
                          <span
                            className={`text-xs px-2 py-1 rounded-full font-bold border ${
                              record.kelancaran === "Lancar"
                                ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                                : record.kelancaran === "Cukup Lancar"
                                ? "bg-amber-100 text-amber-800 border-amber-200"
                                : "bg-rose-100 text-rose-800 border-rose-200"
                            }`}
                          >
                            {record.kelancaran}
                          </span>
                        </div>

                        <div className="mb-3">
                          <p className="text-xs font-bold text-slate-500 mb-1">
                            Aspek Tajwid:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {record.tajwid.map((t) => (
                              <span
                                key={t}
                                className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-semibold border border-blue-100"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {record.catatan && (
                          <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
                            <p className="text-xs font-medium text-slate-600 italic">
                              "{record.catatan}"
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <FiBook className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    <p className="font-medium text-slate-500">
                      Belum ada penilaian
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
