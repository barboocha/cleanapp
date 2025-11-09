import { Task, TaskAssignment } from '@/types/models';

/**
 * Vypočítá, kdo má být příští přiřazen k úkolu
 */
export function nextUser(
  task: Task,
  currentDate: Date = new Date()
): string | null {
  if (task.assignedUserIds.length === 0) {
    return null;
  }

  // Pokud je přiřazen jen jeden uživatel, vracíme ho
  if (task.assignedUserIds.length === 1) {
    return task.assignedUserIds[0];
  }

  // Pro více uživatelů používáme rotaci
  const index = task.rotationIndex % task.assignedUserIds.length;
  return task.assignedUserIds[index];
}

/**
 * Aktualizuje rotaci po splnění úkolu
 */
export function updateRotation(task: Task): Task {
  if (task.assignedUserIds.length <= 1) {
    return task;
  }

  return {
    ...task,
    rotationIndex: (task.rotationIndex + 1) % task.assignedUserIds.length,
  };
}

/**
 * Vypočítá přiřazení pro všechny due dates
 */
export function assignUsers(
  task: Task,
  dueDates: Date[]
): Array<{ date: Date; userId: string }> {
  if (task.assignedUserIds.length === 0) {
    return [];
  }

  const assignments: Array<{ date: Date; userId: string }> = [];
  let currentRotationIndex = task.rotationIndex;

  for (const date of dueDates) {
    const index = currentRotationIndex % task.assignedUserIds.length;
    const userId = task.assignedUserIds[index];
    assignments.push({ date, userId });

    // Pro každý další due date rotujeme
    if (task.assignedUserIds.length > 1) {
      currentRotationIndex += 1;
    }
  }

  return assignments;
}

/**
 * Vypočítá, kolik úkolů má každý uživatel v daném období
 */
export function distribution(
  task: Task,
  dueDates: Date[]
): Record<string, number> {
  const assignments = assignUsers(task, dueDates);
  const distribution: Record<string, number> = {};

  for (const { userId } of assignments) {
    distribution[userId] = (distribution[userId] || 0) + 1;
  }

  return distribution;
}



