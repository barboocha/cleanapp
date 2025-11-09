'use client';

import { TaskAssignment } from '@/types/models';
import { useAppStore } from '@/lib/store/useAppStore';
import { format } from 'date-fns';
import { cs } from 'date-fns/locale';

interface TaskListProps {
  assignments: TaskAssignment[];
}

export default function TaskList({ assignments }: TaskListProps) {
  const { tasks } = useAppStore();

  const getTask = (taskId: string) => {
    return tasks.find((t) => t.id === taskId);
  };

  const handleComplete = (assignment: TaskAssignment) => {
    const task = getTask(assignment.taskId);
    if (!task) return;

    const updatedAssignment: TaskAssignment = {
      ...assignment,
      completedAt: new Date(),
      pointsEarned: task.difficulty === 'easy' ? 1 : task.difficulty === 'medium' ? 3 : 5,
    };

    useAppStore.getState().updateAssignment(updatedAssignment);

    // Aktualizuj body uživatele
    const currentUser = useAppStore.getState().currentUser;
    if (currentUser && updatedAssignment.pointsEarned) {
      useAppStore.getState().setCurrentUser({
        ...currentUser,
        totalPoints: currentUser.totalPoints + updatedAssignment.pointsEarned,
      });
    }
  };

  if (assignments.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
        Žádné úkoly k zobrazení
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {assignments.map((assignment) => {
        const task = getTask(assignment.taskId);
        if (!task) return null;

        const isOverdue = assignment.dueDate < new Date() && !assignment.completedAt;

        return (
          <div
            key={assignment.id}
            className={`bg-white rounded-lg shadow p-4 ${
              isOverdue ? 'border-l-4 border-red-500' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{task.title}</h3>
                {task.description && (
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-500">
                    {format(assignment.dueDate, 'd. M. yyyy', { locale: cs })}
                  </span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      task.difficulty === 'easy'
                        ? 'bg-green-100 text-green-800'
                        : task.difficulty === 'medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {task.difficulty === 'easy'
                      ? 'Snadný'
                      : task.difficulty === 'medium'
                      ? 'Střední'
                      : 'Těžký'}
                  </span>
                </div>
              </div>
              {!assignment.completedAt && (
                <button
                  onClick={() => handleComplete(assignment)}
                  className="ml-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                >
                  Splnit
                </button>
              )}
              {assignment.completedAt && (
                <span className="ml-4 text-green-500">✓ Hotovo</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}



