'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';
import { cs } from 'date-fns/locale';
import { useAppStore } from '@/lib/store/useAppStore';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { assignments } = useAppStore();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getAssignmentsForDay = (day: Date) => {
    return assignments.filter(
      (a) => isSameDay(new Date(a.dueDate), day) && !a.completedAt
    );
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={previousMonth}
          className="px-3 py-1 hover:bg-gray-100 rounded text-gray-900"
        >
          ←
        </button>
        <h3 className="text-lg font-semibold text-gray-900">
          {format(currentDate, 'LLLL yyyy', { locale: cs })}
        </h3>
        <button
          onClick={nextMonth}
          className="px-3 py-1 hover:bg-gray-100 rounded text-gray-900"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const dayAssignments = getAssignmentsForDay(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={day.toISOString()}
              className={`min-h-[60px] p-1 border rounded ${
                !isCurrentMonth ? 'bg-gray-50 text-gray-400' : 'text-gray-900'
              } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
            >
              <div className={`text-sm font-medium mb-1 ${!isCurrentMonth ? 'text-gray-400' : 'text-gray-900'}`}>
                {format(day, 'd')}
              </div>
              {dayAssignments.length > 0 && (
                <div className="text-xs">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto"></div>
                  <span className="text-gray-600">{dayAssignments.length}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

