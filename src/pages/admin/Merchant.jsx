import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiMapPin,
  FiDownload,
  FiDollarSign,
  FiClock,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { merchantData, transactionData } from "../../data/demoData";
import { formatCurrency } from "../../utils/helpers";

export default function AdminMerchant() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter merchants
  const filteredMerchants = merchantData.filter(
    (m) =>
      m.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.lokasi.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get transaction stats for each merchant
  const getMerchantStats = (merchantId) => {
    const merchantTrx = transactionData.filter(
      (t) => t.merchantId === merchantId
    );
    return {
      totalTransaksi: merchantTrx.length,
      totalPendapatan: merchantTrx.reduce((sum, t) => sum + t.nominal, 0),
    };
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
                Data Merchant
              </h1>
              <p className="text-gray-500">Kelola merchant dan POS kasir</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
                <FiDownload className="w-4 h-4" />
                Export
              </button>
              <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-green-700">
                <FiPlus className="w-4 h-4" />
                Tambah Merchant
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Merchant</p>
              <p className="text-2xl font-bold text-gray-800">
                {merchantData.length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Aktif</p>
              <p className="text-2xl font-bold text-green-600">
                {merchantData.filter((m) => m.status === "aktif").length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Transaksi</p>
              <p className="text-2xl font-bold text-blue-600">
                {transactionData.filter((t) => t.merchantId).length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Omzet</p>
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(
                  transactionData
                    .filter((t) => t.merchantId)
                    .reduce((s, t) => s + t.nominal, 0)
                )}
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="mb-4">
            <div className="relative max-w-md">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama atau lokasi merchant..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Merchant Cards */}
          <div className="grid lg:grid-cols-2 gap-4">
            {filteredMerchants.map((merchant) => {
              const stats = getMerchantStats(merchant.id);
              return (
                <div key={merchant.id} className="card-custom p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                        <FiDollarSign className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {merchant.nama}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <FiMapPin className="w-3 h-3" />
                          {merchant.lokasi}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        merchant.status === "aktif"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {merchant.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">
                        Total Transaksi
                      </p>
                      <p className="font-bold text-gray-800">
                        {stats.totalTransaksi}x
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">
                        Total Pendapatan
                      </p>
                      <p className="font-bold text-primary">
                        {formatCurrency(stats.totalPendapatan)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <FiClock className="w-3 h-3" />
                      Jam Operasi: {merchant.jamOperasi}
                    </p>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600">
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600">
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
