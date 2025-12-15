import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiFilter,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
  FiDownload,
  FiUpload,
  FiCreditCard,
  FiUser,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { santriData, waliData } from "../../data/demoData";
import { formatCurrency } from "../../utils/helpers";

export default function AdminSantri() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterKelas, setFilterKelas] = useState("semua");
  const [showAddModal, setShowAddModal] = useState(false);

  // Get unique classes
  const kelasList = [...new Set(santriData.map((s) => s.kelas))];

  // Filter santri
  const filteredSantri = santriData.filter((s) => {
    const matchSearch =
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rfidCard.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKelas = filterKelas === "semua" || s.kelas === filterKelas;
    return matchSearch && matchKelas;
  });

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
              <h1 className="text-2xl font-bold text-gray-800">Data Santri</h1>
              <p className="text-gray-500">Kelola data santri dan kartu RFID</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
                <FiUpload className="w-4 h-4" />
                Import
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
                <FiDownload className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-green-700"
              >
                <FiPlus className="w-4 h-4" />
                Tambah Santri
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Santri</p>
              <p className="text-2xl font-bold text-gray-800">
                {santriData.length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Aktif</p>
              <p className="text-2xl font-bold text-green-600">
                {santriData.filter((s) => s.status === "aktif").length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Kartu Terdaftar</p>
              <p className="text-2xl font-bold text-blue-600">
                {santriData.filter((s) => s.rfidCard).length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Saldo</p>
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(santriData.reduce((s, i) => s + i.saldo, 0))}
              </p>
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
                placeholder="Cari nama atau nomor kartu..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <select
              value={filterKelas}
              onChange={(e) => setFilterKelas(e.target.value)}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
            >
              <option value="semua">Semua Kelas</option>
              {kelasList.map((kelas) => (
                <option key={kelas} value={kelas}>
                  {kelas}
                </option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div className="card-custom overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Santri
                  </th>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Kelas
                  </th>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Kartu RFID
                  </th>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Wali
                  </th>
                  <th className="text-right py-4 px-5 text-sm font-semibold text-gray-600">
                    Saldo
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="text-right py-4 px-5 text-sm font-semibold text-gray-600">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSantri.map((santri) => {
                  const wali = waliData.find((w) => w.id === santri.waliId);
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
                              {santri.program}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-gray-600">
                        {santri.kelas}
                      </td>
                      <td className="py-4 px-5">
                        <span className="flex items-center gap-2 text-sm font-mono text-gray-600">
                          <FiCreditCard className="w-4 h-4 text-gray-400" />
                          {santri.rfidCard}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-gray-600">
                        {wali?.nama || "-"}
                      </td>
                      <td className="py-4 px-5 text-right font-semibold text-gray-800">
                        {formatCurrency(santri.saldo)}
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            santri.status === "aktif"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {santri.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600">
                            <FiEdit2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600">
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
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
