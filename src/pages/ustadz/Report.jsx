import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiDownload,
  FiFilter,
  FiSearch,
  FiChevronDown,
  FiTrendingUp,
  FiTrendingDown,
  FiMinus,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { santriData, hafalanData, ustadzData } from "../../data/demoData";
import { formatDate, getRating } from "../../utils/helpers";

export default function UstadzReport() {
  const ustadz = ustadzData[0];
  const [selectedKelas, setSelectedKelas] = useState(ustadz.kelas[0]);
  const [sortBy, setSortBy] = useState("nama");
  const [searchQuery, setSearchQuery] = useState("");

  // Get santri in selected class
  const classSantri = santriData.filter((s) => s.kelas.includes(selectedKelas));

  // Get hafalan data for each santri
  const santriWithProgress = classSantri.map((santri) => {
    const hafalanRecords = hafalanData.filter((h) => h.santriId === santri.id);
    const latestHafalan = hafalanRecords.sort(
      (a, b) => new Date(b.tanggal) - new Date(a.tanggal)
    )[0];

    const avgNilai =
      hafalanRecords.length > 0
        ? Math.round(
            hafalanRecords.reduce((sum, h) => sum + h.nilai, 0) /
              hafalanRecords.length
          )
        : 0;

    return {
      ...santri,
      latestHafalan,
      avgNilai,
      totalSetoran: hafalanRecords.length,
      progress: santri.hafalanProgress,
    };
  });

  // Sort santri
  const sortedSantri = [...santriWithProgress].sort((a, b) => {
    if (sortBy === "nama") return a.nama.localeCompare(b.nama);
    if (sortBy === "progress")
      return b.progress.persentase - a.progress.persentase;
    if (sortBy === "nilai") return b.avgNilai - a.avgNilai;
    return 0;
  });

  // Filter by search
  const filteredSantri = sortedSantri.filter((s) =>
    s.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Class statistics
  const classStats = {
    avgProgress: Math.round(
      santriWithProgress.reduce((sum, s) => sum + s.progress.persentase, 0) /
        santriWithProgress.length
    ),
    avgNilai: Math.round(
      santriWithProgress.reduce((sum, s) => sum + s.avgNilai, 0) /
        santriWithProgress.length
    ),
    totalSetoran: santriWithProgress.reduce(
      (sum, s) => sum + s.totalSetoran,
      0
    ),
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <Sidebar role="ustadz" userName={ustadz.nama} />
      </div>

      <div className="flex-1 flex flex-col">
        <Header userName={ustadz.nama} role="ustadz" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Laporan Progress Kelas
              </h1>
              <p className="text-gray-500">
                Pantau perkembangan hafalan santri
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedKelas}
                onChange={(e) => setSelectedKelas(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-primary"
              >
                {ustadz.kelas.map((kelas) => (
                  <option key={kelas} value={kelas}>
                    {kelas}
                  </option>
                ))}
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-green-700">
                <FiDownload className="w-4 h-4" />
                Export PDF
              </button>
            </div>
          </div>

          {/* Class Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card-custom p-5">
              <p className="text-sm text-gray-500 mb-1">Rata-rata Progress</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-gray-800">
                  {classStats.avgProgress}%
                </span>
                <FiTrendingUp className="w-5 h-5 text-green-500 mb-1" />
              </div>
            </div>
            <div className="card-custom p-5">
              <p className="text-sm text-gray-500 mb-1">Rata-rata Nilai</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-gray-800">
                  {classStats.avgNilai}
                </span>
                <span className="text-sm text-gray-500 mb-1">/ 100</span>
              </div>
            </div>
            <div className="card-custom p-5">
              <p className="text-sm text-gray-500 mb-1">
                Total Setoran Bulan Ini
              </p>
              <span className="text-3xl font-bold text-gray-800">
                {classStats.totalSetoran}
              </span>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari santri..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
            >
              <option value="nama">Urut: Nama</option>
              <option value="progress">Urut: Progress</option>
              <option value="nilai">Urut: Nilai</option>
            </select>
          </div>

          {/* Santri Table */}
          <div className="card-custom overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Santri
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Juz
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Progress
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Rata-rata Nilai
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Setoran
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Terakhir
                  </th>
                  <th className="text-right py-4 px-5 text-sm font-semibold text-gray-600">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSantri.map((santri, idx) => {
                  const rating = getRating(santri.avgNilai);
                  return (
                    <tr
                      key={santri.id}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50"
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={santri.foto}
                            alt={santri.nama}
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <p className="font-semibold text-gray-800">
                              {santri.nama}
                            </p>
                            <p className="text-xs text-gray-500">
                              {santri.kelas}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span className="font-bold text-primary">
                          Juz {santri.progress.currentJuz}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                santri.progress.persentase >= 75
                                  ? "bg-green-500"
                                  : santri.progress.persentase >= 50
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                              style={{
                                width: `${santri.progress.persentase}%`,
                              }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-600 w-10">
                            {santri.progress.persentase}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span
                          className={`px-2 py-1 rounded-lg text-sm font-semibold ${rating.badge}`}
                        >
                          {santri.avgNilai || "-"}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-center text-gray-600">
                        {santri.totalSetoran}x
                      </td>
                      <td className="py-4 px-5 text-center text-sm text-gray-500">
                        {santri.latestHafalan
                          ? formatDate(santri.latestHafalan.tanggal, "short")
                          : "-"}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <Link
                          to={`/ustadz/input-hafalan?santri=${santri.id}`}
                          className="px-3 py-1.5 bg-primary text-white text-xs font-medium rounded-lg hover:bg-green-700"
                        >
                          Input
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
