import { todayISO } from "./content";

const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MOIS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

function addDays(iso: string, n: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function dow(iso: string) {
  return (new Date(iso + "T00:00:00Z").getUTCDay() + 6) % 7; // 0 = lundi
}
const dm = (iso: string) => Number(iso.slice(8, 10));
const mo = (iso: string) => Number(iso.slice(5, 7)) - 1;

/** Semaine en cours (lundi → dimanche), heure de Bruxelles. */
export function currentWeek() {
  const today = todayISO();
  const start = addDays(today, -dow(today));
  const end = addDays(start, 6);
  return { today, start, end };
}

/** Prochain week-end (vendredi → dimanche), ou celui en cours. */
export function currentWeekend() {
  const today = todayISO();
  const d = dow(today);
  const start = d >= 4 ? addDays(today, -(d - 4)) : addDays(today, 4 - d);
  return { start, end: addDays(start, 2) };
}

/** « 7-13 déc. » ou « 29 déc.-4 janv. » */
export function shortRange(a: string, b: string) {
  return mo(a) === mo(b) ? `${dm(a)}-${dm(b)} ${MOIS[mo(b)]}` : `${dm(a)} ${MOIS[mo(a)]}-${dm(b)} ${MOIS[mo(b)]}`;
}
/** « du 7 au 13 décembre » */
export function longRange(a: string, b: string) {
  return mo(a) === mo(b) ? `du ${dm(a)} au ${dm(b)} ${MOIS_LONG[mo(b)]}` : `du ${dm(a)} ${MOIS_LONG[mo(a)]} au ${dm(b)} ${MOIS_LONG[mo(b)]}`;
}
export function longDay(iso: string) {
  return `${dm(iso)} ${MOIS_LONG[mo(iso)]} ${iso.slice(0, 4)}`;
}

export function inRange(date: string | null | undefined, a: string, b: string, dateFin?: string | null) {
  if (!date) return false;
  const end = dateFin || date;
  return date <= b && end >= a;
}
