export const storeHours = [
  { label: 'Mon–Fri', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' },
  { label: 'Sat–Sun', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '17:00' },
];

function formatTime(time: string): string {
  const [hour, minute] = time.split(':');
  const hours = Number(hour);
  return `${hours % 12 || 12}:${minute} ${hours < 12 ? 'AM' : 'PM'}`;
}

export const storeHoursLines = storeHours.map(
  ({ label, opens, closes }) => `${label}: ${formatTime(opens)} – ${formatTime(closes)}`,
);
