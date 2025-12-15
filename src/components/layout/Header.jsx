import { FiSearch, FiBell } from "react-icons/fi";

export default function Header({ userName, role }) {
  return (
    <header className="sticky top-0 z-20 glass-header px-6 py-4 flex items-center justify-between transition-all">
      {/* Mobile Title (visible only on small screens) */}
      <div className="lg:hidden flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold">P</span>
        </div>
        <span className="font-bold text-gray-800">Pesantren Pro</span>
      </div>

      {/* Search Bar (Desktop) */}
      <div className="hidden lg:block flex-1 max-w-lg">
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            <FiSearch className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Cari santri, transaksi, atau menu..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-200/50 rounded-2xl text-sm focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-3 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all group">
          <FiBell className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="notification-badge">3</span>
        </button>

        {/* User Profile (Mobile) */}
        <div className="lg:hidden w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">
          {userName.charAt(0)}
        </div>
      </div>
    </header>
  );
}
