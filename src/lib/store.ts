'use client';
import { atom } from 'jotai';
import { mockUser } from './mock-data';
import type { UserData } from './types';

const userAtomWithPersistence = atom<UserData>(mockUser);

export const userAtom = atom(
  (get) => get(userAtomWithPersistence),
  (get, set, newUserData: UserData | ((prev: UserData) => UserData)) => {
    const nextUserData =
      typeof newUserData === 'function'
        ? newUserData(get(userAtomWithPersistence))
        : newUserData;
    set(userAtomWithPersistence, nextUserData);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('smart-save-user', JSON.stringify(nextUserData));
      } catch (e) {
        console.error("Failed to save user data to localStorage", e);
      }
    }
  }
);
