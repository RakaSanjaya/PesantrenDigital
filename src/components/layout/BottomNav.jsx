import { Link, useLocation } from "react-router-dom";
import { FiHome, FiCreditCard, FiBook, FiBell, FiUser } from "react-icons/fi";

const navItems = [
  { path: "/wali", icon: FiHome, label: "Beranda" },
  { path: "/wali/topup", icon: FiCreditCard, label: "Isi Saldo" },
  { path: "/wali/hafalan", icon: FiBook, label: "Hafalan" },
  { path: "/wali/notifikasi", icon: FiBell, label: "Notifikasi" },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav bg-white border-t border-gray-200 px-2 py-1 lg:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg min-w-[60px] transition-colors ${
              isActive ? "text-primary" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
            <span className={`text-xs mt-1 ${isActive ? "font-medium" : ""}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
