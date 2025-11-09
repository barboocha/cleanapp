import { TaskDifficulty, TaskDifficultyPoints } from '@/types/models';

/**
 * Vypočítá body za splnění úkolu podle obtížnosti
 */
export function calculatePoints(difficulty: TaskDifficulty): number {
  return TaskDifficultyPoints[difficulty];
}

/**
 * Vypočítá bonus body za včasné splnění
 */
export function calculatePointsWithBonus(
  difficulty: TaskDifficulty,
  completedOnTime: boolean = true,
  completedEarly: boolean = false
): number {
  let points = TaskDifficultyPoints[difficulty];

  if (completedEarly) {
    points += 1; // Bonus za předčasné splnění
  }

  return points;
}

/**
 * Vypočítá body za streak (série splněných úkolů)
 */
export function calculateStreakBonus(streakCount: number): number {
  if (streakCount < 7) {
    return 0;
  } else if (streakCount < 30) {
    return 5; // Bonus za týdenní streak
  } else if (streakCount < 100) {
    return 20; // Bonus za měsíční streak
  } else {
    return 50; // Bonus za dlouhodobý streak
  }
}



