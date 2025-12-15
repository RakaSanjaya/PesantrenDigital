import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBell,
  FiCheck,
  FiAlertCircle,
  FiCreditCard,
  FiBook,
  FiSettings,
  FiTrash2,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { notificationData } from "../../data/demoData";
import { formatRelativeTime } from "../../utils/helpers";

const notificationIcons = {
  transaksi: FiCreditCard,
  hafalan: FiBook,
  sistem: FiSettings,
  peringatan: FiAlertCircle,
};

const notificationColors = {
  transaksi: "bg-blue-100 text-blue-700",
  hafalan: "bg-purple-100 text-purple-700",
  sistem: "bg-slate-100 text-slate-700",
  peringatan: "bg-orange-100 text-orange-700",
};

export default function Notifikasi() {
  const [notifications, setNotifications] = useState(notificationData);
  const [filter, setFilter] = useState("semua");

  const filteredNotifications =
    filter === "semua"
      ? notifications
      : filter === "belum_dibaca"
      ? notifications.filter((n) => !n.dibaca)
      : notifications.filter((n) => n.tipe === filter);

  const unreadCount = notifications.filter((n) => !n.dibaca).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, dibaca: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, dibaca: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden lg:block">
        <Sidebar role="wali" userName="Bpk. Raka Sanjaya" />
      </div>

      <div className="flex-1 flex flex-col pb-20 lg:pb-0">
        <Header userName="Bpk. Raka Sanjaya" role="wali" />

        <main className="flex-1 p-4 lg:p-8 max-w-4xl mx-auto w-full">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Notifikasi</h1>
              <p className="text-slate-600 font-medium">
                {unreadCount} pesan belum dibaca
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/10 rounded-xl transition-colors"
              >
                <FiCheck className="w-4 h-4" />
                Tandai Semua Dibaca
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { id: "semua", label: "Semua" },
              { id: "belum_dibaca", label: "Belum Dibaca" },
              { id: "transaksi", label: "Transaksi" },
              { id: "hafalan", label: "Hafalan" },
              { id: "peringatan", label: "Peringatan" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all border ${
                  filter === item.id
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-white text-slate-600 hover:bg-slate-50 border-slate-200 hover:border-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Notification List */}
          <div className="space-y-3">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => {
                const Icon = notificationIcons[notif.tipe] || FiBell;
                const colorClass =
                  notificationColors[notif.tipe] ||
                  "bg-slate-100 text-slate-600";

                return (
                  <div
                    key={notif.id}
                    onClick={() => markAsRead(notif.id)}
                    className={`card-custom p-4 flex gap-4 cursor-pointer group transition-all border ${
                      !notif.dibaca
                        ? "bg-primary/5 border-l-4 border-l-primary border-t-primary/20 border-r-primary/20 border-b-primary/20"
                        : "border-slate-200 hover:border-primary/30"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4
                            className={`text-slate-900 ${
                              !notif.dibaca
                                ? "font-bold text-lg"
                                : "font-semibold"
                            }`}
                          >
                            {notif.judul}
                          </h4>
                          <p
                            className={`text-sm mt-1 line-clamp-2 ${
                              !notif.dibaca
                                ? "text-slate-800 font-medium"
                                : "text-slate-600"
                            }`}
                          >
                            {notif.pesan}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notif.id);
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 font-bold mt-2">
                        {formatRelativeTime(notif.tanggal)}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
                  <FiBell className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-bold text-slate-800 mb-1 text-lg">
                  Tidak ada notifikasi
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  Semua notifikasi akan muncul di sini
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        <BottomNav />
      </div>
    </div>
  );
}
