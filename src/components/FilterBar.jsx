export default function FilterBar({
  dayFilter,
  onDayFilterChange,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="filter-bar">
      <div className="day-tabs">
        <button
          type="button"
          className={dayFilter === "today" ? "tab-active-today" : ""}
          onClick={() => onDayFilterChange("today")}
        >
          ☀️ Jadwal Hari Ini
        </button>
        <button
          type="button"
          className={dayFilter === "tomorrow" ? "tab-active-tomorrow" : ""}
          onClick={() => onDayFilterChange("tomorrow")}
        >
          🌙 Rencana Besok
        </button>
      </div>

      <div className="filter-controls">
        <input
          type="text"
          placeholder="Cari judul atau detail..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          <option value="all">Semua Status</option>
          <option value="active">Belum Selesai</option>
          <option value="completed">Sudah Selesai</option>
        </select>
      </div>
    </div>
  );
}
