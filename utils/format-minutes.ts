export function formatMinutes(minutes: number): string {
  return `${Math.max(0, Math.round(minutes))}′`;
}
