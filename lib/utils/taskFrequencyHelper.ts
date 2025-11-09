import { TaskFrequency, Weekday, WeekdayNames, WeekdayShortNames } from '@/types/models';

/**
 * Vypočítá příští datum, kdy by měl být úkol splněn
 */
export function nextDueDate(
  from: Date,
  frequency: TaskFrequency,
  lastCompleted?: Date
): Date | null {
  const startDate = lastCompleted || from;

  switch (frequency.type) {
    case 'daily':
      const nextDate = new Date(startDate);
      nextDate.setDate(nextDate.getDate() + frequency.interval);
      return nextDate;

    case 'weekly':
      // Najdeme nejbližší den z požadovaných dní
      let currentDate = new Date(startDate);
      for (let i = 0; i < 14; i++) {
        const weekday = currentDate.getDay(); // 0 = neděle, 1 = pondělí, atd.
        const adjustedWeekday = weekday === 0 ? 7 : weekday; // Převod na náš enum (1 = pondělí)
        
        if (frequency.days.includes(adjustedWeekday as Weekday)) {
          return currentDate;
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
      }
      return null;

    case 'monthly':
      const monthlyDate = new Date(startDate);
      monthlyDate.setMonth(monthlyDate.getMonth() + 1);
      monthlyDate.setDate(Math.min(frequency.day, 28));
      
      // Zkontrolujeme, že den existuje v daném měsíci
      const daysInMonth = new Date(
        monthlyDate.getFullYear(),
        monthlyDate.getMonth() + 1,
        0
      ).getDate();
      
      if (frequency.day > daysInMonth) {
        monthlyDate.setDate(daysInMonth);
      }
      
      return monthlyDate;

    case 'yearly':
      const yearlyDate = new Date(startDate);
      yearlyDate.setFullYear(yearlyDate.getFullYear() + 1);
      yearlyDate.setMonth(frequency.month - 1);
      yearlyDate.setDate(Math.min(frequency.day, 28));
      
      const daysInYearMonth = new Date(
        yearlyDate.getFullYear(),
        yearlyDate.getMonth() + 1,
        0
      ).getDate();
      
      if (frequency.day > daysInYearMonth) {
        yearlyDate.setDate(daysInYearMonth);
      }
      
      return yearlyDate;

    default:
      return null;
  }
}

/**
 * Vypočítá všechny due dates pro dané období
 */
export function dueDates(
  frequency: TaskFrequency,
  from: Date,
  to: Date,
  lastCompleted?: Date
): Date[] {
  const dates: Date[] = [];
  let currentDate = new Date(lastCompleted || from);

  while (currentDate <= to) {
    const nextDate = nextDueDate(currentDate, frequency, lastCompleted);
    if (!nextDate || nextDate > to) {
      break;
    }
    dates.push(new Date(nextDate));
    currentDate = new Date(nextDate);
  }

  return dates;
}

/**
 * Vrací popis frekvence v češtině
 */
export function frequencyDescription(frequency: TaskFrequency): string {
  switch (frequency.type) {
    case 'daily':
      if (frequency.interval === 1) {
        return 'Každý den';
      }
      return `Každých ${frequency.interval} dní`;

    case 'weekly':
      if (frequency.days.length === 1) {
        const dayName = WeekdayNames[frequency.days[0] as Weekday];
        return `Každé ${dayName.toLowerCase()}`;
      }
      const dayNames = frequency.days
        .map((d) => WeekdayShortNames[d as Weekday])
        .join(', ');
      return `Každé ${dayNames}`;

    case 'monthly':
      return `Každý ${frequency.day}. den v měsíci`;

    case 'yearly':
      const monthNames = [
        '',
        'leden',
        'únor',
        'březen',
        'duben',
        'květen',
        'červen',
        'červenec',
        'srpen',
        'září',
        'říjen',
        'listopad',
        'prosinec',
      ];
      const monthName = monthNames[frequency.month] || `${frequency.month}. měsíc`;
      return `Každý ${frequency.day}. ${monthName}`;
  }
}

