import type { CalendarDate, YearMonth } from "../content/index.ts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function monthName(month: string): string {
  const name = MONTHS[Number(month) - 1];
  if (!name) throw new Error(`Invalid month ${month}`);
  return name;
}

export function formatMonth(date: YearMonth): string {
  const [year = "", month = ""] = date.split("-");
  return `${monthName(month)} ${year}`;
}

export function formatDay(date: CalendarDate): string {
  const [year = "", month = "", day = ""] = date.split("-");
  return `${Number(day)} ${monthName(month)} ${year}`;
}
