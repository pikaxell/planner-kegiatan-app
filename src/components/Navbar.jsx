export default function Navbar({
  totalCount,
  completedCount,
  currentDayLabel,
  onDailyReset,
}) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="day-pill">{currentDayLabel}</span>
        <h1>Planner Kegiatan Harian</h1>
        <p className="identity">FERDINAN MAHRUS — 1247050064</p>
      </div>
      <div className="navbar-actions">
        <div className="stats-badge">
          Selesai:{" "}
          <strong>
            {completedCount}/{totalCount}
          </strong>
        </div>
        <button
          type="button"
          className="btn-reset"
          onClick={onDailyReset}
          title="Hapus kegiatan kemarin & pindahkan rencana besok ke hari ini"
        >
          ↻ Reset Hari Baru
        </button>
      </div>
    </header>
  );
}
