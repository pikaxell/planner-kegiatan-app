import { useState } from "react";

export default function ActivityForm({ onAddActivity }) {
  const [title, setTitle] = useState("");
  const [targetDay, setTargetDay] = useState("tomorrow");
  const [category, setCategory] = useState("Kuliah");
  const [time, setTime] = useState("08:00");
  const [detailsText, setDetailsText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Ubah setiap baris teks menjadi array checklist detail
    const detailItems = detailsText
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "")
      .map((line, index) => ({
        id: Date.now() + index,
        text: line,
        done: false,
      }));

    onAddActivity({
      title: title.trim(),
      targetDay,
      category,
      time,
      detailItems,
    });

    setTitle("");
    setDetailsText("");
  };

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>+ Catat Kegiatan</h2>
        <span className="night-hint">
          Tips: Catat malam ini untuk jadwal besok
        </span>
      </div>

      <div className="form-row">
        <input
          type="text"
          placeholder="Nama kegiatan..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <select
          value={targetDay}
          onChange={(e) => setTargetDay(e.target.value)}
        >
          <option value="tomorrow">🌙 Untuk Besok</option>
          <option value="today">☀️ Untuk Hari Ini</option>
        </select>
      </div>

      <div className="form-row">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Kuliah">Kuliah</option>
          <option value="Pola-Hidup">Pola Hidup</option>
          <option value="Hobi">Hobi</option>
          <option value="Skill">Skill</option>
        </select>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit" className="btn-submit">
          Simpan
        </button>
      </div>

      <div className="form-row">
        <textarea
          rows="3"
          placeholder="Tulis detail ke bawah (tekan Enter untuk baris baru, link https://... otomatis bisa diklik)"
          value={detailsText}
          onChange={(e) => setDetailsText(e.target.value)}
        />
      </div>
    </form>
  );
}
