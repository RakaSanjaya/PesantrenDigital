import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiDollarSign,
  FiClock,
  FiBook,
  FiLogOut,
  FiSettings,
  FiUsers,
  FiShoppingBag,
  FiFileText,
  FiCreditCard,
  FiGrid,
} from "react-icons/fi";

export default function Sidebar({ role, userName }) {
  const location = useLocation();

  const menus = {
    wali: [
      { path: "/wali", label: "Dashboard", icon: FiHome },
      { path: "/wali/topup", label: "Isi Saldo", icon: FiCreditCard },
      { path: "/wali/riwayat", label: "Riwayat", icon: FiClock },
      { path: "/wali/hafalan", label: "Hafalan", icon: FiBook },
    ],
    merchant: [
      { path: "/merchant", label: "POS System", icon: FiDollarSign },
      { path: "/merchant/riwayat", label: "Riwayat", icon: FiClock },
    ],
    ustadz: [
      { path: "/ustadz", label: "Dashboard", icon: FiHome },
      { path: "/ustadz/input-hafalan", label: "Input Hafalan", icon: FiBook },
      { path: "/ustadz/jadwal", label: "Jadwal", icon: FiClock },
    ],
    admin: [
      { path: "/admin", label: "Dashboard", icon: FiGrid },
      { path: "/admin/santri", label: "Data Santri", icon: FiUsers },
      { path: "/admin/merchant", label: "Merchant", icon: FiShoppingBag },
      {
        path: "/admin/laporan-keuangan",
        label: "Keuangan",
        icon: FiDollarSign,
      },
      { path: "/admin/logs", label: "System Logs", icon: FiFileText },
    ],
  };

  const currentMenu = menus[role] || [];

  return (
    <aside className="w-72 h-screen sticky top-0 bg-white border-r border-gray-100 flex flex-col shadow-sm z-30">
      {/* Brand Logo */}
      <div className="p-8 pb-4">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-2xl font-bold text-white tracking-tighter">
              P
            </span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800 leading-tight">
              Pesantren
              <br />
              Digital Pro
            </h1>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
          Menu Utama
        </p>

        {currentMenu.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path !== "/" && location.pathname.startsWith(item.path));
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative overflow-hidden ${
                isActive
                  ? "bg-primary/5 text-primary font-semibold shadow-sm"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <div
                className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full transition-all duration-200 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />

              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/30">
        <div className="glass-panel p-4 rounded-2xl border border-white/50 mb-2">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold border-2 border-white shadow-sm">
              {userName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-800 truncate">
                {userName}
              </p>
              <p className="text-xs text-gray-500 capitalize">{role}</p>
            </div>
          </div>
          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
          >
            <FiLogOut className="w-3.5 h-3.5" />
            Keluar Aplikasi
          </Link>
        </div>
      </div>
    </aside>
  );
}
