'use client';

import { useState } from 'react';
import { Task, TaskFrequency, TaskDifficulty, Weekday } from '@/types/models';
import { useAppStore } from '@/lib/store/useAppStore';
import { dueDates, frequencyDescription } from '@/lib/utils/taskFrequencyHelper';
import { assignUsers } from '@/lib/utils/rotationService';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTaskModal({ isOpen, onClose }: CreateTaskModalProps) {
  const { currentHousehold, rooms, currentUser, addTask, addAssignment } = useAppStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [difficulty, setDifficulty] = useState<TaskDifficulty>(TaskDifficulty.Medium);
  const [frequencyType, setFrequencyType] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');
  const [dailyInterval, setDailyInterval] = useState(1);
  const [weeklyDays, setWeeklyDays] = useState<Weekday[]>([]);
  const [monthlyDay, setMonthlyDay] = useState(1);
  const [yearlyMonth, setYearlyMonth] = useState(1);
  const [yearlyDay, setYearlyDay] = useState(1);

  if (!isOpen) return null;

  const handleWeeklyDayToggle = (day: Weekday) => {
    setWeeklyDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = () => {
    if (!title.trim() || !selectedRoomId || !currentHousehold || !currentUser) return;

    let frequency: TaskFrequency;

    switch (frequencyType) {
      case 'daily':
        frequency = { type: 'daily', interval: dailyInterval };
        break;
      case 'weekly':
        frequency = { type: 'weekly', days: weeklyDays };
        break;
      case 'monthly':
        frequency = { type: 'monthly', day: monthlyDay };
        break;
      case 'yearly':
        frequency = { type: 'yearly', month: yearlyMonth, day: yearlyDay };
        break;
    }

    const task: Task = {
      id: Date.now().toString(),
      householdId: currentHousehold.id,
      roomId: selectedRoomId,
      title,
      description: description || undefined,
      frequency,
      difficulty,
      assignedUserIds: [currentUser.id],
      rotationIndex: 0,
      isActive: true,
      createdAt: new Date(),
    };

    // Vypočítáme due dates a přiřazení
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);
    const dates = dueDates(frequency, new Date(), endDate);
    const assignments = assignUsers(task, dates);

    addTask(task);

    // Přidáme přiřazení
    assignments.forEach(({ date, userId }) => {
      addAssignment({
        id: Date.now().toString() + date.getTime(),
        taskId: task.id,
        userId,
        dueDate: date,
      });
    });

    // Reset formuláře
    setTitle('');
    setDescription('');
    setSelectedRoomId('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Vytvořit nový úkol</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Název úkolu</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                placeholder="Např. Vysát koberec"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Popis (volitelné)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Místnost</label>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
              >
                <option value="">Vyberte místnost</option>
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.icon} {room.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Obtížnost</label>
              <div className="flex gap-2">
                {Object.values(TaskDifficulty).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`px-4 py-2 rounded-lg ${
                      difficulty === diff
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {diff === TaskDifficulty.Easy
                      ? 'Snadný'
                      : diff === TaskDifficulty.Medium
                      ? 'Střední'
                      : 'Těžký'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Frekvence</label>
              <select
                value={frequencyType}
                onChange={(e) =>
                  setFrequencyType(
                    e.target.value as 'daily' | 'weekly' | 'monthly' | 'yearly'
                  )
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 text-gray-900 bg-white"
              >
                <option value="daily">Každých X dní</option>
                <option value="weekly">Konkrétní dny v týdnu</option>
                <option value="monthly">Konkrétní den v měsíci</option>
                <option value="yearly">Konkrétní datum v roce</option>
              </select>

              {frequencyType === 'daily' && (
                <input
                  type="number"
                  min="1"
                  value={dailyInterval}
                  onChange={(e) => setDailyInterval(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                  placeholder="Počet dní"
                />
              )}

              {frequencyType === 'weekly' && (
                <div className="flex flex-wrap gap-2">
                  {[Weekday.Monday, Weekday.Tuesday, Weekday.Wednesday, Weekday.Thursday, Weekday.Friday, Weekday.Saturday, Weekday.Sunday].map((day) => (
                    <button
                      key={day}
                      onClick={() => handleWeeklyDayToggle(day)}
                      className={`px-3 py-1 rounded ${
                        weeklyDays.includes(day)
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      {day === Weekday.Monday
                        ? 'Po'
                        : day === Weekday.Tuesday
                        ? 'Út'
                        : day === Weekday.Wednesday
                        ? 'St'
                        : day === Weekday.Thursday
                        ? 'Čt'
                        : day === Weekday.Friday
                        ? 'Pá'
                        : day === Weekday.Saturday
                        ? 'So'
                        : 'Ne'}
                    </button>
                  ))}
                </div>
              )}

              {frequencyType === 'monthly' && (
                <input
                  type="number"
                  min="1"
                  max="31"
                  value={monthlyDay}
                  onChange={(e) => setMonthlyDay(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                  placeholder="Den v měsíci (1-31)"
                />
              )}

              {frequencyType === 'yearly' && (
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={yearlyMonth}
                    onChange={(e) => setYearlyMonth(parseInt(e.target.value) || 1)}
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                    placeholder="Měsíc (1-12)"
                  />
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={yearlyDay}
                    onChange={(e) => setYearlyDay(parseInt(e.target.value) || 1)}
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white"
                    placeholder="Den (1-31)"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Zrušit
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Vytvořit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

