import { useState, useEffect } from "react";
import { FiCreditCard, FiUser, FiClock, FiDollarSign } from "react-icons/fi";
import { santriData, transactionData } from "../../data/demoData";
import { formatCurrency, formatDate } from "../../utils/helpers";

export default function CekSaldoPublic() {
  const [scannedSantri, setScannedSantri] = useState(null);
  const [countdown, setCountdown] = useState(10);
  const [isScanning, setIsScanning] = useState(false);

  // Auto-return to landing after 10 seconds
  useEffect(() => {
    if (scannedSantri && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      resetToLanding();
    }
  }, [scannedSantri, countdown]);

  // Simulate card scan
  const simulateScan = () => {
    setIsScanning(true);

    // Simulate scan delay
    setTimeout(() => {
      const randomSantri =
        santriData[Math.floor(Math.random() * santriData.length)];
      setScannedSantri(randomSantri);
      setCountdown(10);
      setIsScanning(false);
    }, 1500);
  };

  // Reset to landing
  const resetToLanding = () => {
    setScannedSantri(null);
    setCountdown(10);
  };

  // Get recent transactions for santri
  const recentTransactions = scannedSantri
    ? transactionData
        .filter((t) => t.santriId === scannedSantri.id)
        .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
        .slice(0, 5)
    : [];

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center justify-center p-6 islamic-pattern">
      {!scannedSantri ? (
        /* Landing View */
        <div className="text-center fade-in">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <span className="text-4xl font-bold text-white">P</span>
            </div>
            <h1 className="text-2xl font-bold text-primary">
              Pesantren Digital Pro
            </h1>
            <p className="text-gray-500 mt-1">Sistem Cek Saldo Santri</p>
          </div>

          {/* Instruction */}
          <div className="bg-white rounded-3xl p-12 shadow-xl max-w-md mx-auto">
            {isScanning ? (
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="text-xl font-semibold text-gray-800">
                  Membaca Kartu...
                </p>
              </div>
            ) : (
              <>
                <div className="w-32 h-32 mx-auto mb-8 relative">
                  {/* Card Icon with Animation */}
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl pulse-ring" />
                  <div className="absolute inset-4 bg-primary/20 rounded-xl flex items-center justify-center">
                    <FiCreditCard className="w-16 h-16 text-primary" />
                  </div>
                  {/* Animated Arrow */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
                    <div className="animate-bounce">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-primary"
                      >
                        <path
                          d="M12 5V19M12 19L5 12M12 19L19 12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                  TAP KARTU ANDA
                </h2>
                <p className="text-gray-500 text-lg mb-8">
                  Tempelkan kartu RFID Anda di bawah untuk cek saldo
                </p>

                {/* Simulate Button (for demo) */}
                <button
                  onClick={simulateScan}
                  className="w-full py-4 bg-primary text-white rounded-xl font-semibold text-lg hover:bg-green-700 transition-all"
                >
                  Simulasi Tap Kartu
                </button>
              </>
            )}
          </div>

          {/* Footer */}
          <p className="text-gray-400 text-sm mt-8">
            © 2024 Pesantren Digital Pro
          </p>
        </div>
      ) : (
        /* Result View */
        <div className="w-full max-w-lg fade-in">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-primary p-6 text-center">
              <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-3">
                <span className="text-2xl font-bold text-white">P</span>
              </div>
              <p className="text-green-100 text-sm">Pesantren Digital Pro</p>
            </div>

            {/* Santri Info */}
            <div className="p-6">
              <div className="text-center mb-6">
                <img
                  src={scannedSantri.foto}
                  alt={scannedSantri.nama}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/20"
                />
                <h2 className="text-2xl font-bold text-gray-800">
                  {scannedSantri.nama}
                </h2>
                <p className="text-gray-500">
                  {scannedSantri.kelas} - {scannedSantri.program}
                </p>
              </div>

              {/* Balance */}
              <div className="bg-gradient-to-r from-primary to-green-600 rounded-2xl p-6 text-center text-white mb-6">
                <p className="text-green-100 mb-1">SALDO ANDA</p>
                <p className="text-4xl font-bold">
                  {formatCurrency(scannedSantri.saldo)}
                </p>
              </div>

              {/* Recent Transactions */}
              {recentTransactions.length > 0 && (
                <div className="border-t pt-4">
                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    TRANSAKSI TERAKHIR:
                  </p>
                  <div className="space-y-2">
                    {recentTransactions.map((trx) => (
                      <div
                        key={trx.id}
                        className="flex justify-between items-center text-sm py-2 border-b border-gray-100 last:border-0"
                      >
                        <div>
                          <span className="text-gray-800">
                            • {trx.merchantNama}
                          </span>
                          <span className="text-gray-400 text-xs ml-2">
                            ({formatDate(trx.tanggal, "short")})
                          </span>
                        </div>
                        <span
                          className={`font-medium ${
                            trx.tipe === "kredit"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {trx.tipe === "kredit" ? "+" : "-"}
                          {formatCurrency(trx.nominal)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Countdown Footer */}
            <div className="bg-gray-50 p-4 text-center border-t">
              <div className="flex items-center justify-center gap-2 text-gray-500">
                <FiClock className="w-4 h-4" />
                <span className="text-sm">
                  Informasi akan hilang dalam{" "}
                  <span className="font-bold text-primary">{countdown}</span>{" "}
                  detik
                </span>
              </div>
              {/* Progress Bar */}
              <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-1000 ease-linear"
                  style={{ width: `${(countdown / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Manual Close Button */}
          <button
            onClick={resetToLanding}
            className="w-full mt-4 py-3 bg-white/50 border border-gray-200 rounded-xl text-gray-600 font-medium hover:bg-white transition-all"
          >
            Kembali ke Awal
          </button>
        </div>
      )}
    </div>
  );
}
