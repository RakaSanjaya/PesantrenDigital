import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiSearch,
  FiFilter,
  FiDownload,
  FiArrowUpRight,
  FiArrowDownLeft,
  FiClock,
} from "react-icons/fi";
import { transactionData, merchantData, santriData } from "../../data/demoData";
import {
  formatCurrency,
  formatDate,
  groupTransactionsByDate,
} from "../../utils/helpers";

export default function MerchantRiwayat() {
  const merchant = merchantData[0];
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("hari_ini");

  // Get transactions for this merchant
  const merchantTransactions = transactionData
    .filter((t) => t.merchantId === merchant.id)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

  // Calculate totals
  const totalMasuk = merchantTransactions
    .filter((t) => t.tipe === "debit")
    .reduce((sum, t) => sum + t.nominal, 0);

  const totalTransaksi = merchantTransactions.length;

  // Group by date
  const groupedTransactions = groupTransactionsByDate(merchantTransactions);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-primary text-white p-4">
        <div className="flex items-center gap-4">
          <Link to="/merchant" className="p-2 rounded-lg hover:bg-white/20">
            <FiArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold">{merchant.nama}</h1>
            <p className="text-xs text-green-100">Riwayat Transaksi</p>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="p-4 -mt-2">
        <div className="grid grid-cols-2 gap-3">
          <div className="card-custom p-4">
            <p className="text-sm text-gray-500 mb-1">Total Pendapatan</p>
            <p className="text-xl font-bold text-primary">
              {formatCurrency(totalMasuk)}
            </p>
          </div>
          <div className="card-custom p-4">
            <p className="text-sm text-gray-500 mb-1">Total Transaksi</p>
            <p className="text-xl font-bold text-gray-800">{totalTransaksi}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 pb-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari transaksi..."
              className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-primary text-sm"
            />
          </div>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary"
          >
            <option value="hari_ini">Hari Ini</option>
            <option value="minggu_ini">Minggu Ini</option>
            <option value="bulan_ini">Bulan Ini</option>
            <option value="semua">Semua</option>
          </select>
          <button className="p-3 bg-white rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50">
            <FiDownload className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="px-4 pb-20">
        {Object.entries(groupedTransactions).map(([date, transactions]) => (
          <div key={date} className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
              <FiClock className="w-4 h-4" />
              {date}
            </h3>
            <div className="space-y-2">
              {transactions.map((trx) => {
                const santri = santriData.find((s) => s.id === trx.santriId);
                return (
                  <div
                    key={trx.id}
                    className="card-custom p-4 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                      <FiArrowDownLeft className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {santri?.nama || "Santri"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(trx.tanggal).toLocaleTimeString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        {" • "}
                        {trx.kategori}
                      </p>
                    </div>
                    <span className="font-bold text-green-600">
                      +{formatCurrency(trx.nominal)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {merchantTransactions.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <FiClock className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">
              Belum ada transaksi
            </h3>
            <p className="text-sm text-gray-500">
              Transaksi akan muncul di sini
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
