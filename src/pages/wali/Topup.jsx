import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  FiCreditCard,
  FiSmartphone,
  FiDollarSign,
  FiUser,
  FiChevronRight,
} from "react-icons/fi";
import { SiVisa, SiMastercard } from "react-icons/si";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import BottomNav from "../../components/layout/BottomNav";
import { santriData, waliData } from "../../data/demoData";
import { formatCurrency } from "../../utils/helpers";

const quickAmounts = [50000, 100000, 200000, 500000];

const paymentMethods = [
  {
    id: "bank",
    name: "Transfer Bank",
    description: "Dapatkan Virtual Account otomatis",
    icon: FiCreditCard,
    banks: ["BCA", "Mandiri", "BRI", "BNI"],
  },
  {
    id: "ewallet",
    name: "E-Wallet",
    description: "OVO, GoPay, Dana, ShopeePay",
    icon: FiSmartphone,
  },
  {
    id: "qris",
    name: "QRIS",
    description: "Scan QR Code untuk bayar",
    icon: FiDollarSign,
  },
  {
    id: "manual",
    name: "Konfirmasi Manual",
    description: "Bayar tunai ke bendahara pesantren",
    icon: FiUser,
  },
];

export default function Topup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedSantri, setSelectedSantri] = useState(null);
  const [amount, setAmount] = useState("");
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("pending"); // pending, processing, success

  const wali = waliData[0];
  const santriList = santriData.filter((s) => wali.santriIds.includes(s.id));

  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setAmount(value);
  };

  const handleQuickAmount = (value) => {
    setAmount(value.toString());
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handlePayment = () => {
    setIsProcessing(true);
    setPaymentStatus("processing");

    // Simulate payment process
    setTimeout(() => {
      setPaymentStatus("success");
      setIsProcessing(false);
    }, 3000);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedSantri !== null;
      case 2:
        return amount && parseInt(amount) >= 10000;
      case 3:
        return selectedMethod !== null;
      default:
        return true;
    }
  };

  const currentSantri =
    selectedSantri !== null ? santriList[selectedSantri] : null;
  const adminFee =
    selectedMethod === "bank" ? 2500 : selectedMethod === "ewallet" ? 1500 : 0;
  const totalAmount = parseInt(amount || 0) + adminFee;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <Sidebar role="wali" userName={wali.nama} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header userName={wali.nama} role="wali" />

        <main className="flex-1 p-4 lg:p-6 pb-24 lg:pb-6">
          {/* Back Button & Title */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => (step > 1 ? handleBack() : navigate("/wali"))}
              className="p-2 rounded-lg hover:bg-slate-200 text-slate-700"
            >
              <FiArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Isi Saldo</h1>
              <p className="text-sm text-slate-500 font-medium">
                Langkah {step} dari 4
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8 max-w-2xl mx-auto">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-sm ${
                    s < step
                      ? "bg-primary text-white scale-110"
                      : s === step
                      ? "bg-primary text-white scale-125 ring-4 ring-primary/20"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {s < step ? <FiCheck className="w-4 h-4" /> : s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-16 lg:w-24 h-1 mx-2 rounded-full ${
                      s < step ? "bg-primary" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="max-w-2xl mx-auto">
            {/* Step 1: Select Santri */}
            {step === 1 && (
              <div className="fade-in">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Pilih Santri
                </h2>
                <div className="space-y-3">
                  {santriList.map((santri, idx) => (
                    <button
                      key={santri.id}
                      onClick={() => setSelectedSantri(idx)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all shadow-sm ${
                        selectedSantri === idx
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-slate-200 bg-white hover:border-primary hover:shadow-md"
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedSantri === idx
                            ? "border-primary bg-primary"
                            : "border-slate-300"
                        }`}
                      >
                        {selectedSantri === idx && (
                          <FiCheck className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <img
                        src={santri.foto}
                        alt={santri.nama}
                        className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200"
                      />
                      <div className="flex-1 text-left">
                        <p className="font-bold text-slate-900">
                          {santri.nama}
                        </p>
                        <p className="text-sm font-medium text-slate-500">
                          {santri.kelas}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-400 uppercase">
                          Saldo saat ini
                        </p>
                        <p className="font-bold text-emerald-600 text-lg">
                          {formatCurrency(santri.saldo)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Enter Amount */}
            {step === 2 && (
              <div className="fade-in">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Masukkan Nominal
                </h2>

                <div className="card-custom p-6 mb-6">
                  <div className="mb-4">
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Nominal Top-up
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">
                        Rp
                      </span>
                      <input
                        type="text"
                        value={
                          amount ? parseInt(amount).toLocaleString("id-ID") : ""
                        }
                        onChange={handleAmountChange}
                        placeholder="0"
                        className="w-full pl-12 pr-4 py-4 text-3xl font-bold border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-right text-slate-900 placeholder:text-slate-300"
                      />
                    </div>
                    {amount && parseInt(amount) < 10000 && (
                      <p className="text-sm font-medium text-red-500 mt-2 flex items-center gap-1">
                        Minimal top-up Rp 10.000
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {quickAmounts.map((value) => (
                      <button
                        key={value}
                        onClick={() => handleQuickAmount(value)}
                        className={`py-3 px-4 rounded-lg border text-sm font-bold transition-all ${
                          parseInt(amount) === value
                            ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                            : "border-slate-200 bg-white hover:border-primary text-slate-600 hover:text-primary hover:bg-slate-50"
                        }`}
                      >
                        {formatCurrency(value)}
                      </button>
                    ))}
                  </div>
                </div>

                {currentSantri && (
                  <div className="flex items-center gap-3 p-4 bg-sky-50 border border-sky-100 rounded-xl">
                    <img
                      src={currentSantri.foto}
                      alt={currentSantri.nama}
                      className="w-10 h-10 rounded-full border border-sky-200"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {currentSantri.nama}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        Saldo saat ini:{" "}
                        <span className="text-emerald-600 font-bold">
                          {formatCurrency(currentSantri.saldo)}
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Payment Method */}
            {step === 3 && (
              <div className="fade-in">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Pilih Metode Pembayaran
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all shadow-sm ${
                          selectedMethod === method.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-slate-200 bg-white hover:border-primary hover:shadow-md"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-inner ${
                            selectedMethod === method.id
                              ? "bg-primary"
                              : "bg-slate-100"
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 ${
                              selectedMethod === method.id
                                ? "text-white"
                                : "text-slate-500"
                            }`}
                          />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-bold text-slate-900">
                            {method.name}
                          </p>
                          <p className="text-sm font-medium text-slate-500">
                            {method.description}
                          </p>
                          {method.banks && (
                            <div className="flex gap-2 mt-2">
                              {method.banks.map((bank) => (
                                <span
                                  key={bank}
                                  className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-xs font-bold text-slate-600"
                                >
                                  {bank}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <FiChevronRight
                          className={`w-5 h-5 transition-transform ${
                            selectedMethod === method.id
                              ? "text-primary translate-x-1"
                              : "text-slate-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && paymentStatus === "pending" && (
              <div className="fade-in">
                <h2 className="text-lg font-bold text-slate-900 mb-4">
                  Konfirmasi Pembayaran
                </h2>

                <div className="card-custom p-6 mb-6 border border-slate-200">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">
                        Nama Santri
                      </span>
                      <span className="font-bold text-slate-800">
                        {currentSantri?.nama}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">
                        Nominal Top-up
                      </span>
                      <span className="font-bold text-slate-800">
                        {formatCurrency(parseInt(amount))}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">
                        Metode Pembayaran
                      </span>
                      <span className="font-bold text-slate-800">
                        {
                          paymentMethods.find((m) => m.id === selectedMethod)
                            ?.name
                        }
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">
                        Biaya Admin
                      </span>
                      <span className="font-bold text-slate-800">
                        {formatCurrency(adminFee)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 mt-2 bg-slate-50 -mx-6 px-6 border-t border-slate-100">
                      <span className="text-lg font-bold text-slate-800">
                        Total Pembayaran
                      </span>
                      <span className="text-2xl font-bold text-primary">
                        {formatCurrency(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  className="w-full py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-1"
                >
                  Bayar Sekarang
                </button>
              </div>
            )}

            {/* Payment Processing */}
            {step === 4 && paymentStatus === "processing" && (
              <div className="fade-in text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  Memproses Pembayaran...
                </h2>
                <p className="text-slate-500 font-medium">
                  Mohon tunggu sebentar
                </p>
              </div>
            )}

            {/* Payment Success */}
            {step === 4 && paymentStatus === "success" && (
              <div className="fade-in text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center shadow-lg shadow-emerald-100">
                  <FiCheck className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Pembayaran Berhasil!
                </h2>
                <p className="text-slate-500 font-medium mb-8">
                  Saldo {currentSantri?.nama} telah berhasil ditambahkan
                </p>

                <div className="card-custom p-0 mb-8 text-left max-w-sm mx-auto overflow-hidden border border-slate-200">
                  <div className="text-center p-6 bg-slate-50 border-b border-slate-100">
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Saldo Baru
                    </p>
                    <p className="text-3xl font-bold text-emerald-600">
                      {formatCurrency(
                        (currentSantri?.saldo || 0) + parseInt(amount)
                      )}
                    </p>
                  </div>
                  <div className="p-4 space-y-3 text-sm bg-white">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">
                        Nominal
                      </span>
                      <span className="text-slate-800 font-bold">
                        {formatCurrency(parseInt(amount))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">
                        Referensi
                      </span>
                      <span className="text-slate-800 font-mono font-bold">
                        VA-8801234567890
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 max-w-sm mx-auto">
                  <Link
                    to="/wali"
                    className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Kembali
                  </Link>
                  <button className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-emerald-700 shadow-md shadow-primary/20">
                    Unduh Bukti
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            {step < 4 && (
              <div className="flex gap-4 mt-8">
                <button
                  onClick={handleBack}
                  className={`flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-colors ${
                    step === 1 ? "hidden" : ""
                  }`}
                >
                  Kembali
                </button>
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all shadow-md ${
                    canProceed()
                      ? "bg-primary text-white hover:bg-emerald-700 shadow-primary/20"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                  }`}
                >
                  Lanjutkan
                </button>
              </div>
            )}
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
