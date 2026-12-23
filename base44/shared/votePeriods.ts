export const PARIS_TIME_ZONE = 'Europe/Paris';

const PARIS_DATE = new Intl.DateTimeFormat('en-CA', {
  timeZone: PARIS_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const PARIS_CLOCK = new Intl.DateTimeFormat('en-GB', {
  timeZone: PARIS_TIME_ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

function partsToObject(parts: Intl.DateTimeFormatPart[]) {
  return parts.reduce<Record<string, number>>((acc, part) => {
    if (part.type !== 'literal') acc[part.type] = Number(part.value);
    return acc;
  }, {});
}

function parisOffsetMs(date: Date): number {
  const p = partsToObject(PARIS_CLOCK.formatToParts(date));
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

function parisMidnightUtc(year: number, monthIndex: number, day: number): Date {
  const guess = Date.UTC(year, monthIndex, day, 0, 0, 0);
  let utc = guess - parisOffsetMs(new Date(guess));
  utc = guess - parisOffsetMs(new Date(utc));
  return new Date(utc);
}

/**
 * Bornes Europe/Paris des classements :
 * - mois courant : 1er à 00:00 Paris -> 1er du mois suivant à 00:00 Paris
 * - semaine courante : lundi à 00:00 Paris, intersectée avec le mois courant
 *   pour qu'un vote de la semaine appartienne toujours au mois affiché.
 */
export function parisPeriodBounds(now: Date = new Date()) {
  const p = partsToObject(PARIS_DATE.formatToParts(now));
  const localDate = new Date(Date.UTC(p.year, p.month - 1, p.day));
  const monday = new Date(Date.UTC(
    p.year,
    p.month - 1,
    p.day - ((localDate.getUTCDay() + 6) % 7),
  ));

  const monthStart = parisMidnightUtc(p.year, p.month - 1, 1);
  const monthEnd = parisMidnightUtc(p.year, p.month, 1);
  const mondayStart = parisMidnightUtc(
    monday.getUTCFullYear(),
    monday.getUTCMonth(),
    monday.getUTCDate(),
  );

  const weekStart = new Date(Math.max(mondayStart.getTime(), monthStart.getTime()));
  const weekEnd = new Date(Math.min(
    weekStart.getTime() + 7 * 86_400_000,
    monthEnd.getTime(),
  ));

  return {
    monthStart,
    monthEnd,
    weekStart,
    weekEnd,
    monthStartIso: monthStart.toISOString(),
    monthEndIso: monthEnd.toISOString(),
    weekStartIso: weekStart.toISOString(),
    weekEndIso: weekEnd.toISOString(),
  };
}