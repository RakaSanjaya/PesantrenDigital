import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiBook,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { jadwalData, ustadzData } from "../../data/demoData";
import { formatDate } from "../../utils/helpers";

const eventColors = {
  setoran: "bg-green-100 text-green-700 border-green-200",
  murojaah: "bg-blue-100 text-blue-700 border-blue-200",
  ujian: "bg-red-100 text-red-700 border-red-200",
  kegiatan: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function UstadzJadwal() {
  const ustadz = ustadzData[0];
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState("week"); // 'week' or 'month'

  // Get days of current week
  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1); // Monday

    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      return day;
    });
  };

  const weekDays = getWeekDays();
  const today = new Date();

  // Navigate week
  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get events for a specific day
  const getEventsForDay = (date) => {
    return jadwalData.filter((event) => {
      const eventDate = new Date(event.tanggal);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  // Format month/year header
  const monthYear = currentDate.toLocaleString("id-ID", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:block">
        <Sidebar role="ustadz" userName={ustadz.nama} />
      </div>

      <div className="flex-1 flex flex-col">
        <Header userName={ustadz.nama} role="ustadz" />

        <main className="flex-1 p-4 lg:p-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Jadwal Kegiatan
              </h1>
              <p className="text-gray-500">
                Kelola jadwal setoran, murojaah, dan ujian
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-green-700">
              <FiPlus className="w-5 h-5" />
              Tambah Jadwal
            </button>
          </div>

          {/* Calendar Navigation */}
          <div className="card-custom p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={prevWeek}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-bold text-gray-800 capitalize">
                  {monthYear}
                </h2>
                <button
                  onClick={nextWeek}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={goToToday}
                  className="px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg"
                >
                  Hari Ini
                </button>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setView("week")}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      view === "week"
                        ? "bg-white text-gray-800 shadow-sm"
                        : "text-gray-500"
                    }`}
                  >
                    Minggu
                  </button>
                  <button
                    onClick={() => setView("month")}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      view === "month"
                        ? "bg-white text-gray-800 shadow-sm"
                        : "text-gray-500"
                    }`}
                  >
                    Bulan
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Week View */}
          <div className="grid grid-cols-7 gap-3">
            {weekDays.map((day, idx) => {
              const isToday = day.toDateString() === today.toDateString();
              const events = getEventsForDay(day);
              const dayName = day.toLocaleString("id-ID", { weekday: "short" });
              const dayNum = day.getDate();

              return (
                <div key={idx} className="min-h-[200px]">
                  {/* Day Header */}
                  <div
                    className={`text-center py-3 rounded-t-xl ${
                      isToday
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <p className="text-xs font-medium uppercase">{dayName}</p>
                    <p className="text-xl font-bold">{dayNum}</p>
                  </div>

                  {/* Events */}
                  <div className="bg-white border border-gray-100 border-t-0 rounded-b-xl p-2 space-y-2 min-h-[150px]">
                    {events.length > 0 ? (
                      events.map((event, eIdx) => {
                        const colorClass =
                          eventColors[event.tipe] ||
                          "bg-gray-100 text-gray-700";
                        return (
                          <div
                            key={eIdx}
                            className={`p-2 rounded-lg text-xs border ${colorClass} cursor-pointer hover:opacity-80`}
                          >
                            <p className="font-semibold truncate">
                              {event.judul}
                            </p>
                            <p className="flex items-center gap-1 mt-1 opacity-75">
                              <FiClock className="w-3 h-3" />
                              {event.waktu}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-300">
                        <FiCalendar className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 flex items-center gap-4 justify-center">
            {Object.entries(eventColors).map(([key, value]) => (
              <div key={key} className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded ${value.split(" ")[0]}`} />
                <span className="text-sm text-gray-600 capitalize">{key}</span>
              </div>
            ))}
          </div>

          {/* Upcoming Events List */}
          <div className="mt-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Jadwal Mendatang
            </h3>
            <div className="grid lg:grid-cols-2 gap-4">
              {jadwalData.slice(0, 4).map((event, idx) => {
                const colorClass =
                  eventColors[event.tipe] || "bg-gray-100 text-gray-700";
                return (
                  <div
                    key={idx}
                    className="card-custom p-4 flex items-center gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        colorClass.split(" ")[0]
                      }`}
                    >
                      {event.tipe === "ujian" ? (
                        <FiCheckCircle className="w-5 h-5" />
                      ) : event.tipe === "murojaah" ? (
                        <FiBook className="w-5 h-5" />
                      ) : (
                        <FiUsers className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">
                        {event.judul}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {formatDate(event.tanggal, "long")} • {event.waktu}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-semibold ${colorClass}`}
                    >
                      {event.tipe}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
