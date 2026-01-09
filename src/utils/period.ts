export type Period = {
  label: string;
  start: Date;
  months: string[];
};

export function generateMonths(start: string, count: number) {
  const months: string[] = [];
  const date = new Date(start);

  for (let i = 0; i < count; i++) {
    months.push(
      date.toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
      })
    );
    date.setMonth(date.getMonth() + 1);
  }

  return months;
}

export const periods: Period[] = [
  {
    label: "Sept 2025 - Jun 2026",
    start: new Date("2025-09-01"),
    months: generateMonths("2025-09-01", 10),
  },
];
