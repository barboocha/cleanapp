'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store/useAppStore';
import { DefaultRoom, DefaultRoomIcons } from '@/types/models';
import { Household, Room } from '@/types/models';

export default function HouseholdSetup() {
  const [householdName, setHouseholdName] = useState('');
  const [selectedRooms, setSelectedRooms] = useState<DefaultRoom[]>([]);
  const { currentUser, setCurrentHousehold, setRooms } = useAppStore();

  const handleRoomToggle = (room: DefaultRoom) => {
    setSelectedRooms((prev) =>
      prev.includes(room)
        ? prev.filter((r) => r !== room)
        : [...prev, room]
    );
  };

  const handleCreate = () => {
    if (!householdName.trim() || !currentUser) return;

    const household: Household = {
      id: Date.now().toString(),
      name: householdName,
      ownerId: currentUser.id,
      memberIds: [currentUser.id],
      theme: {
        wallColor: '#FFFFFF',
        floorColor: '#8B4513',
        furnitureStyle: 'modern',
        decorations: [],
      },
      createdAt: new Date(),
    };

    const rooms: Room[] = selectedRooms.map((room) => ({
      id: Date.now().toString() + room,
      householdId: household.id,
      name: room,
      icon: DefaultRoomIcons[room],
      color: '#3498DB',
      createdAt: new Date(),
    }));

    setCurrentHousehold(household);
    setRooms(rooms);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Vytvořte svou domácnost
        </h1>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Název domácnosti
          </label>
          <input
            type="text"
            value={householdName}
            onChange={(e) => setHouseholdName(e.target.value)}
            placeholder="Např. Rodina Novákovi"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Vyberte místnosti (můžete přidat více)
          </label>
          <div className="grid grid-cols-3 gap-3">
            {Object.values(DefaultRoom).map((room) => (
              <button
                key={room}
                onClick={() => handleRoomToggle(room)}
                className={`p-4 border-2 rounded-lg transition ${
                  selectedRooms.includes(room)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-3xl mb-2">{DefaultRoomIcons[room]}</div>
                <div className="text-sm font-medium text-gray-900">{room}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={!householdName.trim() || selectedRooms.length === 0}
          className="w-full py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          Vytvořit domácnost
        </button>
      </div>
    </div>
  );
}

