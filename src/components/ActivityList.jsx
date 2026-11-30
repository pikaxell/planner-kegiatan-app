import ActivityItem from "./ActivityItem";

export default function ActivityList({
  activities,
  onToggle,
  onToggleDetailItem,
  onDelete,
}) {
  if (activities.length === 0) {
    return (
      <div className="empty-state">
        <p>Belum ada kegiatan pada tab ini.</p>
      </div>
    );
  }

  return (
    <ul className="activity-list">
      {activities.map((item) => (
        <ActivityItem
          key={item.id}
          activity={item}
          onToggle={onToggle}
          onToggleDetailItem={onToggleDetailItem}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
