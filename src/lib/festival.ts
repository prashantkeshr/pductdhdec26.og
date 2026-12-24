export interface Festival {
  id: "christmas" | "newyear";
  greeting: string;
  /** First and last day it is shown, as month * 100 + day. A range may run over the new year. */
  from: number;
  to: number;
}

/** Festivals on fixed dates. Ones that move each year need their dates listed per year. */
const FESTIVALS: Festival[] = [
  { id: "christmas", greeting: "Merry Christmas", from: 1215, to: 1226 },
  { id: "newyear", greeting: "Happy New Year", from: 1227, to: 102 },
];

/** The festival on the visitor's date. `?festival=christmas` previews one, `?festival=none` hides it. */
export function festivalFor(date: Date, query = ""): Festival | null {
  const asked = new URLSearchParams(query).get("festival");
  if (asked !== null) return FESTIVALS.find((f) => f.id === asked) ?? null;
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  return FESTIVALS.find(({ from, to }) => (from <= to ? day >= from && day <= to : day >= from || day <= to)) ?? null;
}
