import { Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";

// Wali Santri (Parent)
import WaliDashboard from "./pages/wali/Dashboard";
import Topup from "./pages/wali/Topup";
import RiwayatTransaksi from "./pages/wali/RiwayatTransaksi";
import ProgressHafalan from "./pages/wali/ProgressHafalan";
import Notifikasi from "./pages/wali/Notifikasi";

// Merchant
import MerchantPOS from "./pages/merchant/POSMain";
import MerchantRiwayat from "./pages/merchant/Riwayat";

// Ustadz
import UstadzDashboard from "./pages/ustadz/Dashboard";
import InputHafalan from "./pages/ustadz/InputHafalan";
import UstadzReport from "./pages/ustadz/Report";
import UstadzJadwal from "./pages/ustadz/Jadwal";

// Kios (Public)
import CekSaldoPublic from "./pages/kios/CekSaldoPublic";

// Admin
import AdminDashboard from "./pages/admin/Dashboard";
import AdminSantri from "./pages/admin/Santri";
import AdminWali from "./pages/admin/Wali";
import AdminMerchant from "./pages/admin/Merchant";
import LaporanKeuangan from "./pages/admin/LaporanKeuangan";
import LaporanAkademik from "./pages/admin/LaporanAkademik";
import SystemLogs from "./pages/admin/Logs";

function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      {/* Wali Santri Routes */}
      <Route path="/wali" element={<WaliDashboard />} />
      <Route path="/wali/topup" element={<Topup />} />
      <Route path="/wali/riwayat" element={<RiwayatTransaksi />} />
      <Route path="/wali/hafalan" element={<ProgressHafalan />} />
      <Route path="/wali/notifikasi" element={<Notifikasi />} />

      {/* Merchant Routes */}
      <Route path="/merchant" element={<MerchantPOS />} />
      <Route path="/merchant/riwayat" element={<MerchantRiwayat />} />

      {/* Ustadz Routes */}
      <Route path="/ustadz" element={<UstadzDashboard />} />
      <Route path="/ustadz/input-hafalan" element={<InputHafalan />} />
      <Route path="/ustadz/report" element={<UstadzReport />} />
      <Route path="/ustadz/jadwal" element={<UstadzJadwal />} />

      {/* Public Kios Route */}
      <Route path="/kios" element={<CekSaldoPublic />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/santri" element={<AdminSantri />} />
      <Route path="/admin/wali" element={<AdminWali />} />
      <Route path="/admin/merchant" element={<AdminMerchant />} />
      <Route path="/admin/laporan-keuangan" element={<LaporanKeuangan />} />
      <Route path="/admin/laporan-akademik" element={<LaporanAkademik />} />
      <Route path="/admin/logs" element={<SystemLogs />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
