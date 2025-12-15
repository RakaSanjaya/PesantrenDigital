import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPhone,
  FiMail,
  FiDownload,
  FiUsers,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { waliData, santriData } from "../../data/demoData";

export default function AdminWali() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter wali
  const filteredWali = waliData.filter(
    (w) =>
      w.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get children count for each wali
  const getChildrenCount = (waliId) => {
    return santriData.filter((s) => s.waliId === waliId).length;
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
                Data Wali Santri
              </h1>
              <p className="text-gray-500">Kelola data orang tua/wali santri</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
                <FiDownload className="w-4 h-4" />
                Export
              </button>
              <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-green-700">
                <FiPlus className="w-4 h-4" />
                Tambah Wali
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Total Wali</p>
              <p className="text-2xl font-bold text-gray-800">
                {waliData.length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Terverifikasi</p>
              <p className="text-2xl font-bold text-green-600">
                {waliData.length}
              </p>
            </div>
            <div className="card-custom p-4">
              <p className="text-sm text-gray-500">Rata-rata Anak</p>
              <p className="text-2xl font-bold text-blue-600">
                {(santriData.length / waliData.length).toFixed(1)}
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
                placeholder="Cari nama atau email wali..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Table */}
          <div className="card-custom overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Nama Wali
                  </th>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Email
                  </th>
                  <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600">
                    Telepon
                  </th>
                  <th className="text-center py-4 px-5 text-sm font-semibold text-gray-600">
                    Jumlah Anak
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
                {filteredWali.map((wali) => (
                  <tr
                    key={wali.id}
                    className="border-b border-gray-50 last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                          {wali.nama.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">
                            {wali.nama}
                          </p>
                          <p className="text-xs text-gray-500">
                            {wali.hubungan}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className="flex items-center gap-2 text-sm text-gray-600">
                        <FiMail className="w-4 h-4 text-gray-400" />
                        {wali.email}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <span className="flex items-center gap-2 text-sm text-gray-600">
                        <FiPhone className="w-4 h-4 text-gray-400" />
                        {wali.telepon}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-center">
                      <span className="flex items-center justify-center gap-1 font-semibold text-gray-800">
                        <FiUsers className="w-4 h-4 text-gray-400" />
                        {getChildrenCount(wali.id)}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-center">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        Aktif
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
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
