const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Brunei" });

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(iso));
}

export function formatDateRange(start: string, end: string): string {
  return start === end ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`;
}

export function initials(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

export function winRate(wins: number, matches: number): string {
  return `${matches === 0 ? "0.0" : ((wins / matches) * 100).toFixed(1)}%`;
}
