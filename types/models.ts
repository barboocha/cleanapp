// TypeScript ekvivalent Swift modelů

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: AvatarData;
  totalPoints: number;
  householdId?: string;
  createdAt: Date;
}

export interface AvatarData {
  hairColor: string;
  skinColor: string;
  outfitColor: string;
  accessories: string[];
}

export interface Household {
  id: string;
  name: string;
  ownerId: string;
  memberIds: string[];
  theme: HouseholdTheme;
  createdAt: Date;
}

export interface HouseholdTheme {
  wallColor: string;
  floorColor: string;
  furnitureStyle: string;
  decorations: string[];
}

export interface Room {
  id: string;
  householdId: string;
  name: string;
  icon: string;
  color: string;
  createdAt: Date;
}

export type TaskFrequency =
  | { type: 'daily'; interval: number }
  | { type: 'weekly'; days: Weekday[] }
  | { type: 'monthly'; day: number }
  | { type: 'yearly'; month: number; day: number };

export enum Weekday {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
  Sunday = 7,
}

export const WeekdayNames: Record<Weekday, string> = {
  [Weekday.Monday]: 'Pondělí',
  [Weekday.Tuesday]: 'Úterý',
  [Weekday.Wednesday]: 'Středa',
  [Weekday.Thursday]: 'Čtvrtek',
  [Weekday.Friday]: 'Pátek',
  [Weekday.Saturday]: 'Sobota',
  [Weekday.Sunday]: 'Neděle',
};

export const WeekdayShortNames: Record<Weekday, string> = {
  [Weekday.Monday]: 'Po',
  [Weekday.Tuesday]: 'Út',
  [Weekday.Wednesday]: 'St',
  [Weekday.Thursday]: 'Čt',
  [Weekday.Friday]: 'Pá',
  [Weekday.Saturday]: 'So',
  [Weekday.Sunday]: 'Ne',
};

export enum TaskDifficulty {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard',
}

export const TaskDifficultyNames: Record<TaskDifficulty, string> = {
  [TaskDifficulty.Easy]: 'Snadný',
  [TaskDifficulty.Medium]: 'Střední',
  [TaskDifficulty.Hard]: 'Těžký',
};

export const TaskDifficultyPoints: Record<TaskDifficulty, number> = {
  [TaskDifficulty.Easy]: 1,
  [TaskDifficulty.Medium]: 3,
  [TaskDifficulty.Hard]: 5,
};

export const TaskDifficultyColors: Record<TaskDifficulty, string> = {
  [TaskDifficulty.Easy]: '#2ECC71',
  [TaskDifficulty.Medium]: '#F39C12',
  [TaskDifficulty.Hard]: '#E74C3C',
};

export interface Task {
  id: string;
  householdId: string;
  roomId: string;
  title: string;
  description?: string;
  frequency: TaskFrequency;
  difficulty: TaskDifficulty;
  assignedUserIds: string[];
  rotationIndex: number;
  isActive: boolean;
  createdAt: Date;
  lastCompleted?: Date;
}

export interface TaskAssignment {
  id: string;
  taskId: string;
  userId: string;
  dueDate: Date;
  completedAt?: Date;
  pointsEarned?: number;
}

export interface TaskCompletion {
  id: string;
  taskId: string;
  userId: string;
  completedAt: Date;
  pointsEarned: number;
}

export enum DefaultRoom {
  Kitchen = 'Kuchyně',
  LivingRoom = 'Obývací pokoj',
  Bedroom = 'Ložnice',
  Bathroom = 'Koupelna',
  Hallway = 'Chodba',
  DiningRoom = 'Jídelna',
  Office = 'Kancelář',
  Garage = 'Garáž',
  Garden = 'Zahrada',
}

export const DefaultRoomIcons: Record<DefaultRoom, string> = {
  [DefaultRoom.Kitchen]: '🍳',
  [DefaultRoom.LivingRoom]: '🛋️',
  [DefaultRoom.Bedroom]: '🛏️',
  [DefaultRoom.Bathroom]: '🚿',
  [DefaultRoom.Hallway]: '🚪',
  [DefaultRoom.DiningRoom]: '🍽️',
  [DefaultRoom.Office]: '💼',
  [DefaultRoom.Garage]: '🚗',
  [DefaultRoom.Garden]: '🌳',
};



