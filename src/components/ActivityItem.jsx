import { useState } from "react";

// Helper untuk mendeteksi URL di dalam teks detail agar bisa diklik
function renderTextWithLinks(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, i) =>
    urlRegex.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="detail-link"
        onClick={(e) => e.stopPropagation()}
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default function ActivityItem({
  activity,
  onToggle,
  onToggleDetailItem,
  onDelete,
}) {
  const [showDetails, setShowDetails] = useState(true);
  const hasDetails = activity.detailItems && activity.detailItems.length > 0;

  return (
    <li className={`activity-item ${activity.completed ? "done" : ""}`}>
      {/* Baris Atas: Judul di Kiri, Jam di Pojok Kanan */}
      <div className="item-top-row">
        <div className="item-left" onClick={() => onToggle(activity.id)}>
          <input type="checkbox" checked={activity.completed} readOnly />
          <strong>{activity.title}</strong>
        </div>
        <span className="time-corner">⏰ {activity.time}</span>
      </div>

      {/* Baris Bawah: Badge Kategori & Tombol Aksi */}
      <div className="item-bottom-row">
        <div className="item-meta">
          <span className="badge-category">{activity.category}</span>
          <span className="badge-day">
            {activity.targetDay === "tomorrow" ? "Besok" : "Hari Ini"}
          </span>
        </div>

        <div className="item-actions">
          {hasDetails && (
            <button
              type="button"
              className="btn-toggle-detail"
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails
                ? "Sembunyikan ▲"
                : `Detail (${activity.detailItems.length}) ▼`}
            </button>
          )}
          <button
            type="button"
            className="btn-delete"
            onClick={() => onDelete(activity.id)}
          >
            Hapus
          </button>
        </div>
      </div>

      {/* Daftar Detail ke Bawah (Bisa Dicoret & Klik Link) */}
      {hasDetails && showDetails && (
        <ul className="detail-checklist">
          {activity.detailItems.map((detail) => (
            <li
              key={detail.id}
              className={`detail-row ${detail.done ? "detail-done" : ""}`}
              onClick={() => onToggleDetailItem(activity.id, detail.id)}
              title="Klik untuk mencoret"
            >
              <span className="detail-dash">-</span>
              <span>{renderTextWithLinks(detail.text)}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
