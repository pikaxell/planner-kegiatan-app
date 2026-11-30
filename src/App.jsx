import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ActivityForm from "./components/ActivityForm";
import FilterBar from "./components/FilterBar";
import ActivityList from "./components/ActivityList";
import "./App.css";

const DEFAULT_DATA = [
  {
    id: 1,
    title: "Kumpulkan Tugas React Pertemuan 7",
    targetDay: "today",
    category: "Kuliah",
    time: "20:00",
    completed: false,
    detailItems: [
      { id: 101, text: "Buka portal https://lms.uinsgd.ac.id", done: true },
      { id: 102, text: "Pastikan minimal 5 commit di GitHub", done: false },
      { id: 103, text: "Tautkan link aplikasi ke web pribadi", done: false },
    ],
  },
];

export default function App() {
  const todayStr = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem("ferdi_daily_activities_v2");
    return saved ? JSON.parse(saved) : DEFAULT_DATA;
  });

  const [dayFilter, setDayFilter] = useState("today");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "ferdi_daily_activities_v2",
      JSON.stringify(activities),
    );
  }, [activities]);

  // Reset otomatis saat tanggal berganti
  useEffect(() => {
    const currentDateKey = new Date().toDateString();
    const lastSavedDate = localStorage.getItem("ferdi_last_active_date");

    if (lastSavedDate && lastSavedDate !== currentDateKey) {
      setActivities((prev) =>
        prev
          .filter((item) => item.targetDay === "tomorrow")
          .map((item) => ({
            ...item,
            targetDay: "today",
            completed: false,
            detailItems: (item.detailItems || []).map((d) => ({
              ...d,
              done: false,
            })),
          })),
      );
    }
    localStorage.setItem("ferdi_last_active_date", currentDateKey);
  }, []);

  const handleManualDailyReset = () => {
    if (
      !window.confirm(
        "Reset hari baru? Jadwal 'Hari Ini' akan dihapus dan 'Besok' dipindahkan ke 'Hari Ini'.",
      )
    ) {
      return;
    }
    setActivities((prev) =>
      prev
        .filter((item) => item.targetDay === "tomorrow")
        .map((item) => ({
          ...item,
          targetDay: "today",
          completed: false,
          detailItems: (item.detailItems || []).map((d) => ({
            ...d,
            done: false,
          })),
        })),
    );
    setDayFilter("today");
  };

  const handleAddActivity = (newItem) => {
    const created = {
      id: Date.now(),
      ...newItem,
      completed: false,
    };
    setActivities([created, ...activities]);
    setDayFilter(newItem.targetDay);
  };

  // Coret/selesaikan seluruh kegiatan utama sekaligus
  const handleToggleActivity = (id) => {
    setActivities(
      activities.map((item) => {
        if (item.id !== id) return item;
        const nextCompleted = !item.completed;
        return {
          ...item,
          completed: nextCompleted,
          detailItems: (item.detailItems || []).map((d) => ({
            ...d,
            done: nextCompleted,
          })),
        };
      }),
    );
  };

  // Coret satuan di daftar detail -> otomatis selesaikan induk jika semua tercetak selesai
  const handleToggleDetailItem = (activityId, detailId) => {
    setActivities(
      activities.map((item) => {
        if (item.id !== activityId) return item;
        const updatedDetails = item.detailItems.map((d) =>
          d.id === detailId ? { ...d, done: !d.done } : d,
        );
        const allDetailsDone =
          updatedDetails.length > 0 && updatedDetails.every((d) => d.done);

        return {
          ...item,
          detailItems: updatedDetails,
          completed: allDetailsDone,
        };
      }),
    );
  };

  const handleDeleteActivity = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  const filteredActivities = activities
    .filter((item) => {
      const matchesDay = item.targetDay === dayFilter;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && !item.completed) ||
        (statusFilter === "completed" && item.completed);
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.detailItems || []).some((d) =>
          d.text.toLowerCase().includes(searchQuery.toLowerCase()),
        );

      return matchesDay && matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (a.completed !== b.completed) {
        return Number(a.completed) - Number(b.completed);
      }
      return a.time.localeCompare(b.time);
    });

  const todayTasks = activities.filter((item) => item.targetDay === "today");
  const completedTodayCount = todayTasks.filter(
    (item) => item.completed,
  ).length;

  return (
    <div className="app-container">
      <Navbar
        totalCount={todayTasks.length}
        completedCount={completedTodayCount}
        currentDayLabel={todayStr}
        onDailyReset={handleManualDailyReset}
      />
      <main className="main-content">
        <ActivityForm onAddActivity={handleAddActivity} />
        <FilterBar
          dayFilter={dayFilter}
          onDayFilterChange={setDayFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <ActivityList
          activities={filteredActivities}
          onToggle={handleToggleActivity}
          onToggleDetailItem={handleToggleDetailItem}
          onDelete={handleDeleteActivity}
        />
      </main>
    </div>
  );
}
