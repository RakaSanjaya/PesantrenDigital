import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiFilter,
  FiDownload,
  FiSearch,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiCalendar,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { transactionData, santriData, waliData } from "../../data/demoData";
import {
  formatCurrency,
  formatDate,
  getTransactionStyle,
} from "../../utils/helpers";

export default function RiwayatTransaksi() {
  const [selectedSantri, setSelectedSantri] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const wali = waliData[0];
  const santriList = santriData.filter((s) => wali.santriIds.includes(s.id));

  // Filter transactions
  let filteredTransactions = transactionData.filter((t) =>
    santriList.some((s) => s.id === t.santriId)
  );

  if (selectedSantri !== "all") {
    filteredTransactions = filteredTransactions.filter(
      (t) => t.santriId === selectedSantri
    );
  }

  if (selectedCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(
      (t) => t.kategori === selectedCategory
    );
  }

  if (searchQuery) {
    filteredTransactions = filteredTransactions.filter((t) =>
      t.merchantNama.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sort by date descending
  filteredTransactions.sort(
    (a, b) => new Date(b.tanggal) - new Date(a.tanggal)
  );

  // Group by date
  const groupedTransactions = filteredTransactions.reduce((groups, trx) => {
    const date = formatDate(trx.tanggal, "full");
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(trx);
    return groups;
  }, {});

  // Calculate totals
  const totalKredit = filteredTransactions
    .filter((t) => t.tipe === "kredit")
    .reduce((sum, t) => sum + t.nominal, 0);

  const totalDebit = filteredTransactions
    .filter((t) => t.tipe === "debit")
    .reduce((sum, t) => sum + t.nominal, 0);

  const categories = ["all", "Kantin", "Buku", "Laundry", "Top-up", "SPP"];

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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Link
                to="/wali"
                className="p-2 rounded-lg hover:bg-slate-200 text-slate-700"
              >
                <FiArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-xl font-bold text-slate-900">
                Riwayat Transaksi
              </h1>
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-200 text-slate-600 bg-white border border-slate-200 shadow-sm">
              <FiDownload className="w-5 h-5" />
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="card-custom p-4 border border-emerald-100 bg-emerald-50/50">
              <p className="text-sm font-bold text-slate-500 mb-1 uppercase tracking-wide">
                Total Masuk
              </p>
              <p className="text-2xl font-bold text-emerald-700">
                +{formatCurrency(totalKredit)}
              </p>
            </div>
            <div className="card-custom p-4 border border-rose-100 bg-rose-50/50">
              <p className="text-sm font-bold text-slate-500 mb-1 uppercase tracking-wide">
                Total Keluar
              </p>
              <p className="text-2xl font-bold text-rose-700">
                -{formatCurrency(totalDebit)}
              </p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari transaksi..."
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 border rounded-xl flex items-center gap-2 text-sm font-bold transition-all shadow-sm ${
                showFilters
                  ? "border-primary bg-primary text-white"
                  : "border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
              }`}
            >
              <FiFilter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="card-custom p-4 mb-4 fade-in bg-white border border-slate-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Santri Filter */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Santri
                  </label>
                  <select
                    value={selectedSantri}
                    onChange={(e) => setSelectedSantri(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:border-primary bg-slate-50 text-slate-800"
                  >
                    <option value="all">Semua Santri</option>
                    {santriList.map((santri) => (
                      <option key={santri.id} value={santri.id}>
                        {santri.nama}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Period Filter */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Periode
                  </label>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:border-primary bg-slate-50 text-slate-800"
                  >
                    <option value="all">Semua Waktu</option>
                    <option value="today">Hari Ini</option>
                    <option value="week">Minggu Ini</option>
                    <option value="month">Bulan Ini</option>
                  </select>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Kategori
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:border-primary bg-slate-50 text-slate-800"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === "all" ? "Semua Kategori" : cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Transaction List */}
          <div className="space-y-6">
            {Object.entries(groupedTransactions).map(([date, transactions]) => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <FiCalendar className="w-4 h-4 text-slate-500" />
                  <h3 className="text-sm font-bold text-slate-600 uppercase tracking-wide">
                    {date}
                  </h3>
                </div>

                <div className="card-custom divide-y divide-slate-100 overflow-hidden border border-slate-200">
                  {transactions.map((trx) => {
                    // Update styles helper usage would need update, but we can override locally or trust existing
                    // existing helper likely uses colors, let's assume class names are safe but we might need to override if they are gray
                    const style = getTransactionStyle(trx.tipe);
                    // note: getTransactionStyle returns objects with classes like 'text-green-600', which is fine.
                    // We just need to concern ourselves with the layout text.
                    const santri = santriList.find(
                      (s) => s.id === trx.santriId
                    );

                    return (
                      <div
                        key={trx.id}
                        className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${style.bgColor}`}
                          >
                            {trx.tipe === "kredit" ? (
                              <FiArrowDownLeft
                                className={`w-5 h-5 ${style.color}`}
                              />
                            ) : (
                              <FiArrowUpRight
                                className={`w-5 h-5 ${style.color}`}
                              />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {trx.merchantNama}
                            </p>
                            <p className="text-xs font-medium text-slate-500 mt-0.5">
                              {santri?.nama} • {formatDate(trx.tanggal, "time")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-bold text-base ${
                              style.color === "text-green-600"
                                ? "text-emerald-700"
                                : "text-rose-700"
                            }`}
                          >
                            {style.prefix}
                            {formatCurrency(trx.nominal)}
                          </p>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                              trx.status === "sukses"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {trx.status === "sukses" ? "Sukses" : "Pending"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                <FiSearch className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Tidak Ada Transaksi
              </h3>
              <p className="text-slate-500 font-medium">
                Tidak ditemukan transaksi dengan filter yang dipilih
              </p>
            </div>
          )}
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
