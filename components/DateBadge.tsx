export function DateBadge({ day, monthYear }: { day: string; monthYear: string }) {
  return (
    <div className="date-badge">
      <span className="date-badge__day">{day}</span>
      <span className="date-badge__month">{monthYear}</span>
    </div>
  );
}
