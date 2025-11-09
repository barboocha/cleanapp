'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store/useAppStore';
import TaskList from './TaskList';
import CalendarView from './CalendarView';
import StatsCard from './StatsCard';
import CreateTaskModal from '../Tasks/CreateTaskModal';

export default function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { currentUser, currentHousehold, tasks, assignments } = useAppStore();

  const myAssignments = assignments.filter(
    (a) => a.userId === currentUser?.id && !a.completedAt
  );

  const completedCount = assignments.filter(
    (a) => a.userId === currentUser?.id && a.completedAt
  ).length;

  const totalPoints = currentUser?.totalPoints || 0;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Vítejte, {currentUser?.name}!
            </h1>
            <p className="text-gray-600 mt-1">
              {currentHousehold?.name || 'Domácnost'}
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition"
          >
            + Nový úkol
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatsCard
            title="Moje úkoly"
            value={myAssignments.length}
            icon="📋"
            color="blue"
          />
          <StatsCard
            title="Splněno"
            value={completedCount}
            icon="✅"
            color="green"
          />
          <StatsCard
            title="Body"
            value={totalPoints}
            icon="⭐"
            color="yellow"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Moje úkoly</h2>
            <TaskList assignments={myAssignments} />
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">Kalendář</h2>
            <CalendarView />
          </div>
        </div>
      </div>

      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
