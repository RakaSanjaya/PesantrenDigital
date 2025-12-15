import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiCreditCard,
  FiDollarSign,
  FiUser,
  FiCheck,
  FiX,
  FiClock,
  FiLogOut,
  FiRefreshCw,
  FiDelete,
} from "react-icons/fi";
import { santriData, merchantData, transactionData } from "../../data/demoData";
import { formatCurrency, formatDate } from "../../utils/helpers";

export default function MerchantPOS() {
  const [mode, setMode] = useState("transaction"); // 'transaction' or 'balance'
  const [amount, setAmount] = useState("");
  const [scannedSantri, setScannedSantri] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [transactionComplete, setTransactionComplete] = useState(false);
  const [isShiftOpen, setIsShiftOpen] = useState(true);
  const [todayTransactions, setTodayTransactions] = useState([]);

  const merchant = merchantData[0]; // Demo: Kantin Al-Barakah

  // Simulate shift data
  const shiftData = {
    openTime: "07:00",
    totalTransactions: 23,
    totalAmount: 345000,
    successCount: 23,
    failedCount: 0,
  };

  // Keypad handler
  const handleKeyPress = (key) => {
    if (key === "clear") {
      setAmount("");
    } else if (key === "backspace") {
      setAmount((prev) => prev.slice(0, -1));
    } else if (key === "enter") {
      if (amount && parseInt(amount) > 0) {
        simulateScan();
      }
    } else {
      if (amount.length < 10) {
        setAmount((prev) => prev + key);
      }
    }
  };

  // Simulate RFID scan
  const simulateScan = () => {
    // Randomly select a santri for demo
    const randomSantri =
      santriData[Math.floor(Math.random() * santriData.length)];
    setScannedSantri(randomSantri);
    setShowConfirmation(true);
  };

  // Handle transaction confirmation
  const confirmTransaction = () => {
    setShowConfirmation(false);
    setTransactionComplete(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setTransactionComplete(false);
      setScannedSantri(null);
      setAmount("");
    }, 3000);
  };

  // Cancel transaction
  const cancelTransaction = () => {
    setShowConfirmation(false);
    setScannedSantri(null);
  };

  // Balance check mode
  const handleBalanceCheck = () => {
    const randomSantri =
      santriData[Math.floor(Math.random() * santriData.length)];
    setScannedSantri(randomSantri);
    setShowConfirmation(true);
  };

  // Close balance modal
  const closeBalanceModal = () => {
    setScannedSantri(null);
    setShowConfirmation(false);
  };

  const parsedAmount = parseInt(amount) || 0;
  const newBalance = scannedSantri ? scannedSantri.saldo - parsedAmount : 0;
  const hasEnoughBalance = newBalance >= 0;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-primary text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <FiDollarSign className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">{merchant.nama}</h1>
              <p className="text-xs text-green-100">{merchant.lokasi}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isShiftOpen && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-lg">
                <FiClock className="w-4 h-4" />
                <span className="text-sm">Shift: {shiftData.openTime}</span>
              </div>
            )}
            <Link to="/" className="p-2 rounded-lg hover:bg-white/20">
              <FiLogOut className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mode Toggle */}
      <div className="p-4 bg-white border-b">
        <div className="flex gap-2">
          <button
            onClick={() => setMode("transaction")}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              mode === "transaction"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <FiCreditCard className="w-5 h-5" />
            Mode Transaksi
          </button>
          <button
            onClick={() => setMode("balance")}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
              mode === "balance"
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <FiUser className="w-5 h-5" />
            Mode Cek Saldo
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4">
        {mode === "transaction" ? (
          /* Transaction Mode */
          <div className="max-w-md mx-auto">
            {/* Amount Display */}
            <div className="card-custom p-6 mb-6 text-center">
              <p className="text-sm text-gray-500 mb-2">Nominal Transaksi</p>
              <div className="text-4xl lg:text-5xl font-bold text-gray-800 min-h-[60px] flex items-center justify-center">
                {amount ? formatCurrency(parseInt(amount)) : "Rp 0"}
              </div>
            </div>

            {/* Keypad */}
            <div className="card-custom p-4 mb-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  "1",
                  "2",
                  "3",
                  "4",
                  "5",
                  "6",
                  "7",
                  "8",
                  "9",
                  "clear",
                  "0",
                  "backspace",
                ].map((key) => (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className={`keypad-btn ${
                      key === "clear"
                        ? "text-red-500"
                        : key === "backspace"
                        ? "text-orange-500"
                        : ""
                    }`}
                  >
                    {key === "clear" ? (
                      "C"
                    ) : key === "backspace" ? (
                      <FiDelete className="w-6 h-6" />
                    ) : (
                      key
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan Button */}
            <button
              onClick={simulateScan}
              disabled={!amount || parseInt(amount) <= 0}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all ${
                amount && parseInt(amount) > 0
                  ? "bg-primary text-white hover:bg-green-700 pulse-ring"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              <FiCreditCard className="w-6 h-6" />
              Tap Kartu Santri
            </button>
          </div>
        ) : (
          /* Balance Check Mode */
          <div className="max-w-md mx-auto text-center">
            <div className="card-custom p-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center pulse-ring">
                <FiCreditCard className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Mode Cek Saldo
              </h2>
              <p className="text-gray-500 mb-8">
                Minta santri untuk tap kartu di reader
              </p>

              <button
                onClick={handleBalanceCheck}
                className="w-full py-4 bg-primary text-white rounded-xl font-semibold hover:bg-green-700 transition-all"
              >
                Simulasi Tap Kartu
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Shift Summary Bar */}
      {isShiftOpen && (
        <div className="bg-white border-t p-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="text-gray-500">Hari Ini:</span>
              <span className="font-medium">
                {shiftData.totalTransactions} Transaksi
              </span>
              <span className="font-medium text-primary">
                {formatCurrency(shiftData.totalAmount)}
              </span>
            </div>
            <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-all">
              Tutup Shift
            </button>
          </div>
        </div>
      )}

      {/* Transaction Confirmation Modal */}
      {showConfirmation && mode === "transaction" && scannedSantri && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm slide-up">
            <div className="p-6">
              <h3 className="text-lg font-bold text-center text-gray-800 mb-6">
                Konfirmasi Transaksi
              </h3>

              {/* Santri Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-6">
                <img
                  src={scannedSantri.foto}
                  alt={scannedSantri.nama}
                  className="w-16 h-16 rounded-full bg-gray-200"
                />
                <div>
                  <p className="font-semibold text-gray-800">
                    {scannedSantri.nama}
                  </p>
                  <p className="text-sm text-gray-500">{scannedSantri.kelas}</p>
                  <p className="text-xs text-gray-400">
                    {scannedSantri.rfidCard}
                  </p>
                </div>
              </div>

              {/* Transaction Details */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-500">Saldo Sekarang</span>
                  <span className="font-medium">
                    {formatCurrency(scannedSantri.saldo)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Nominal Transaksi</span>
                  <span className="font-medium text-red-600">
                    -{formatCurrency(parsedAmount)}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-medium text-gray-800">
                    Saldo Setelah
                  </span>
                  <span
                    className={`font-bold text-lg ${
                      hasEnoughBalance ? "text-primary" : "text-red-600"
                    }`}
                  >
                    {formatCurrency(newBalance)}
                  </span>
                </div>
              </div>

              {!hasEnoughBalance && (
                <div className="p-3 bg-red-50 rounded-lg mb-6">
                  <p className="text-sm text-red-600 text-center">
                    ⚠️ Saldo tidak mencukupi!
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={cancelTransaction}
                  className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  onClick={confirmTransaction}
                  disabled={!hasEnoughBalance}
                  className={`flex-1 py-3 rounded-xl font-medium ${
                    hasEnoughBalance
                      ? "bg-primary text-white hover:bg-green-700"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Konfirmasi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Balance Check Modal */}
      {showConfirmation && mode === "balance" && scannedSantri && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm slide-up">
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiUser className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">
                  Informasi Santri
                </h3>
              </div>

              {/* Santri Info */}
              <div className="text-center mb-6">
                <img
                  src={scannedSantri.foto}
                  alt={scannedSantri.nama}
                  className="w-20 h-20 rounded-full bg-gray-200 mx-auto mb-3"
                />
                <p className="text-xl font-bold text-gray-800">
                  {scannedSantri.nama}
                </p>
                <p className="text-gray-500">{scannedSantri.kelas}</p>
              </div>

              {/* Balance */}
              <div className="p-4 bg-primary/10 rounded-xl text-center mb-6">
                <p className="text-sm text-gray-600 mb-1">Saldo Terkini</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(scannedSantri.saldo)}
                </p>
              </div>

              {/* Recent Transactions */}
              <div className="mb-6">
                <p className="text-sm font-medium text-gray-600 mb-2">
                  Transaksi Terakhir:
                </p>
                <div className="space-y-2">
                  {transactionData
                    .filter((t) => t.santriId === scannedSantri.id)
                    .slice(0, 3)
                    .map((trx) => (
                      <div
                        key={trx.id}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-gray-500">
                          • {trx.merchantNama}
                        </span>
                        <span
                          className={
                            trx.tipe === "kredit"
                              ? "text-green-600"
                              : "text-red-600"
                          }
                        >
                          {trx.tipe === "kredit" ? "+" : "-"}
                          {formatCurrency(trx.nominal)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <button
                onClick={closeBalanceModal}
                className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-green-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Complete Toast */}
      {transactionComplete && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 slide-up">
          <div className="flex items-center gap-3 px-6 py-4 bg-green-600 text-white rounded-xl shadow-lg">
            <FiCheck className="w-6 h-6" />
            <span className="font-medium">Transaksi Berhasil!</span>
          </div>
        </div>
      )}
    </div>
  );
}
