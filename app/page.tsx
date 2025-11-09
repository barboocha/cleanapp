'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store/useAppStore';
import Dashboard from '@/components/Dashboard/Dashboard';
import HouseholdSetup from '@/components/Household/HouseholdSetup';

export default function Home() {
  const { currentUser, currentHousehold } = useAppStore();

  // Mock user pro testování
  useEffect(() => {
    if (!currentUser) {
      useAppStore.getState().setCurrentUser({
        id: '1',
        email: 'test@example.com',
        name: 'Test Uživatel',
        totalPoints: 0,
        createdAt: new Date(),
      });
    }
  }, [currentUser]);

  if (!currentHousehold) {
    return <HouseholdSetup />;
  }

  return <Dashboard />;
}



