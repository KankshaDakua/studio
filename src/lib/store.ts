'use client';
import { atom } from 'jotai';
import { mockUser } from './mock-data';
import type { UserData } from './types';
import { useEffect, useState } from 'react';

// This function safely gets the initial user data from localStorage or falls back to mockUser.
const getInitialUser = (): UserData => {
    // On the server, always return mockUser.
    if (typeof window === 'undefined') {
        return mockUser;
    }
    
    try {
        const item = window.localStorage.getItem('smart-save-user');
        // If there's an item in localStorage, parse it. Otherwise, use mockUser as the default.
        if (item) {
            return JSON.parse(item);
        } else {
            // On first load, seed localStorage with the mock user data.
            window.localStorage.setItem('smart-save-user', JSON.stringify(mockUser));
            return mockUser;
        }
    } catch (error) {
        console.error("Failed to parse user data from localStorage:", error);
        return mockUser; // Fallback to mockUser in case of parsing error
    }
};

const userAtomWithPersistence = atom<UserData>(getInitialUser());

export const userAtom = atom(
  (get) => get(userAtomWithPersistence),
  (get, set, newUserData: UserData | ((prev: UserData) => UserData)) => {
    const nextUserData =
      typeof newUserData === 'function'
        ? newUserData(get(userAtomWithPersistence))
        : newUserData;
    set(userAtomWithPersistence, nextUserData);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('smart-save-user', JSON.stringify(nextUserData));
    }
  }
);

// A hook to handle client-side hydration for Jotai atoms.
export const useHydrateAtoms = (initialState: [any, any][]) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return isHydrated ? initialState : [];
};
