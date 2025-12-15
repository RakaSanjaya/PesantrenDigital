import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  FiSearch,
  FiUpload,
  FiX,
  FiBook,
  FiMic,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { santriData, ustadzData } from "../../data/demoData";
import { formatCurrency } from "../../utils/helpers";

const tajwidOptions = [
  "Makhraj Huruf",
  "Panjang Pendek (Mad)",
  "Ghunnah",
  "Idgham",
  "Qalqalah",
  "Ikhfa",
  "Iqlab",
];

const kelancaranOptions = [
  {
    value: "lancar",
    label: "Lancar",
    color: "bg-green-100 text-green-700 border-green-300",
  },
  {
    value: "cukup",
    label: "Cukup Lancar",
    color: "bg-yellow-100 text-yellow-700 border-yellow-300",
  },
  {
    value: "bimbingan",
    label: "Perlu Bimbingan",
    color: "bg-red-100 text-red-700 border-red-300",
  },
];

export default function InputHafalan() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedSantri = searchParams.get("santri");

  const ustadz = ustadzData[0];
  const classSantri = santriData.filter((s) =>
    ustadz.kelas.includes(s.kelas.split(" ")[0] + " " + s.kelas.split(" ")[1])
  );

  // Form state
  const [selectedSantri, setSelectedSantri] = useState(
    preselectedSantri
      ? classSantri.find((s) => s.id === preselectedSantri)
      : null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showSantriDropdown, setShowSantriDropdown] = useState(false);
  const [juz, setJuz] = useState("");
  const [halamanMulai, setHalamanMulai] = useState("");
  const [halamanSelesai, setHalamanSelesai] = useState("");
  const [kelancaran, setKelancaran] = useState("");
  const [selectedTajwid, setSelectedTajwid] = useState([]);
  const [nilai, setNilai] = useState(75);
  const [catatan, setCatatan] = useState("");
  const [uploadAudio, setUploadAudio] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter santri based on search
  const filteredSantri = classSantri.filter((s) =>
    s.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Toggle tajwid selection
  const toggleTajwid = (item) => {
    setSelectedTajwid((prev) =>
      prev.includes(item) ? prev.filter((t) => t !== item) : [...prev, item]
    );
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  // Reset form for next santri
  const handleNextSantri = () => {
    setIsSuccess(false);
    setSelectedSantri(null);
    setJuz("");
    setHalamanMulai("");
    setHalamanSelesai("");
    setKelancaran("");
    setSelectedTajwid([]);
    setNilai(75);
    setCatatan("");
    setUploadAudio(false);
  };

  // Check if form is valid
  const isFormValid =
    selectedSantri && juz && halamanMulai && halamanSelesai && kelancaran;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar role="ustadz" userName={ustadz.nama} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header userName={ustadz.nama} role="ustadz" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Link to="/ustadz" className="p-2 rounded-lg hover:bg-gray-100">
              <FiArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Input Progress Hafalan
              </h1>
              <p className="text-sm text-gray-500">
                Catat perkembangan hafalan santri
              </p>
            </div>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
              {/* Santri Selection */}
              <div className="card-custom p-5 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Pilih Santri
                </h3>

                <div className="relative">
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={selectedSantri ? selectedSantri.nama : searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSelectedSantri(null);
                      }}
                      onFocus={() => setShowSantriDropdown(true)}
                      placeholder="Cari nama santri..."
                      className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                    />
                    {selectedSantri && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSantri(null);
                          setSearchQuery("");
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
                      >
                        <FiX className="w-4 h-4 text-gray-400" />
                      </button>
                    )}
                  </div>

                  {/* Dropdown */}
                  {showSantriDropdown && !selectedSantri && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 max-h-64 overflow-y-auto z-10">
                      {filteredSantri.map((santri) => (
                        <button
                          key={santri.id}
                          type="button"
                          onClick={() => {
                            setSelectedSantri(santri);
                            setSearchQuery("");
                            setShowSantriDropdown(false);
                          }}
                          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-all"
                        >
                          <img
                            src={santri.foto}
                            alt={santri.nama}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="text-left">
                            <p className="font-medium text-gray-800">
                              {santri.nama}
                            </p>
                            <p className="text-sm text-gray-500">
                              {santri.kelas}
                            </p>
                          </div>
                        </button>
                      ))}
                      {filteredSantri.length === 0 && (
                        <p className="p-4 text-center text-gray-500">
                          Santri tidak ditemukan
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Selected Santri Card */}
                {selectedSantri && (
                  <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
                    <div className="flex items-center gap-4">
                      <img
                        src={selectedSantri.foto}
                        alt={selectedSantri.nama}
                        className="w-14 h-14 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          {selectedSantri.nama}
                        </p>
                        <p className="text-sm text-gray-500">
                          {selectedSantri.kelas}
                        </p>
                        <p className="text-sm text-primary">
                          Progress saat ini: Juz{" "}
                          {selectedSantri.hafalanProgress.currentJuz} (
                          {selectedSantri.hafalanProgress.persentase}%)
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Juz and Page Selection */}
              <div className="card-custom p-5 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Detail Hafalan
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Juz
                    </label>
                    <select
                      value={juz}
                      onChange={(e) => setJuz(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                    >
                      <option value="">Pilih</option>
                      {Array.from({ length: 30 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Juz {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Halaman Mulai
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={halamanMulai}
                      onChange={(e) => setHalamanMulai(e.target.value)}
                      placeholder="1"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">
                      Halaman Selesai
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={halamanSelesai}
                      onChange={(e) => setHalamanSelesai(e.target.value)}
                      placeholder="5"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Assessment Section */}
              <div className="card-custom p-5 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Penilaian</h3>

                {/* Kelancaran */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-600 mb-3">
                    Tingkat Kelancaran
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {kelancaranOptions.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setKelancaran(option.value)}
                        className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
                          kelancaran === option.value
                            ? option.color + " border-current"
                            : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tajwid */}
                <div className="mb-6">
                  <label className="block text-sm text-gray-600 mb-3">
                    Aspek Tajwid yang Dikuasai
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {tajwidOptions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleTajwid(item)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedTajwid.includes(item)
                            ? "bg-primary text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {selectedTajwid.includes(item) && (
                          <FiCheck className="inline w-4 h-4 mr-1" />
                        )}
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nilai Slider */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm text-gray-600">Nilai</label>
                    <span className="text-2xl font-bold text-primary">
                      {nilai}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={nilai}
                    onChange={(e) => setNilai(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                  </div>
                </div>

                {/* Catatan */}
                <div>
                  <label className="block text-sm text-gray-600 mb-2">
                    Catatan untuk Orang Tua
                  </label>
                  <textarea
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    placeholder="Masukkan catatan evaluasi atau pesan untuk orang tua..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary resize-none"
                  />
                </div>
              </div>

              {/* Audio Upload Option */}
              <div className="card-custom p-5 mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={uploadAudio}
                    onChange={(e) => setUploadAudio(e.target.checked)}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-gray-800">Upload rekaman audio</span>
                </label>

                {uploadAudio && (
                  <div className="mt-4 p-6 border-2 border-dashed border-gray-200 rounded-xl text-center">
                    <FiMic className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm text-gray-500 mb-2">
                      Klik untuk upload atau drag & drop
                    </p>
                    <p className="text-xs text-gray-400">
                      MP3, WAV, M4A (max 10MB)
                    </p>
                    <input type="file" accept="audio/*" className="hidden" />
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                  isFormValid && !isSubmitting
                    ? "bg-primary text-white hover:bg-green-700"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Menyimpan...
                  </span>
                ) : (
                  "Simpan Progress Hafalan"
                )}
              </button>
            </form>
          ) : (
            /* Success State */
            <div className="max-w-md mx-auto text-center py-12 fade-in">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                <FiCheck className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Berhasil Disimpan!
              </h2>
              <p className="text-gray-500 mb-8">
                Progress hafalan {selectedSantri?.nama} telah berhasil dicatat.
              </p>

              <div className="card-custom p-4 mb-6 text-left">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={selectedSantri?.foto}
                    alt={selectedSantri?.nama}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-800">
                      {selectedSantri?.nama}
                    </p>
                    <p className="text-sm text-gray-500">
                      Juz {juz}, Hal. {halamanMulai}-{halamanSelesai}
                    </p>
                  </div>
                  <span className="ml-auto text-2xl font-bold text-primary">
                    {nilai}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to="/ustadz"
                  className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50"
                >
                  Kembali
                </Link>
                <button
                  onClick={handleNextSantri}
                  className="flex-1 py-3 bg-primary text-white rounded-xl font-medium hover:bg-green-700"
                >
                  Input Santri Lain
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
