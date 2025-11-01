'use client';
import { atom } from 'jotai';
import { mockUser } from './mock-data';
import type { UserData } from './types';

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
        return mockUser;
    }
};

// This is the base atom that holds the user data.
const baseUserAtom = atom<UserData>(getInitialUser());

// This is the derived atom that components will use.
// It has a custom write function to automatically persist any changes to localStorage.
export const userAtom = atom(
    (get) => get(baseUserAtom), // The 'read' function just gets the value from the base atom.
    (get, set, newUser: UserData | ((prev: UserData) => UserData)) => {
        // This 'write' function is called whenever the atom's state is set.
        const currentUser = get(baseUserAtom);
        const updatedUser = typeof newUser === 'function' ? newUser(currentUser) : newUser;
        
        // Update the state in the atom.
        set(baseUserAtom, updatedUser);
        
        // Persist the new state to localStorage on the client side.
        if (typeof window !== 'undefined') {
            try {
                window.localStorage.setItem('smart-save-user', JSON.stringify(updatedUser));
            } catch (error) {
                console.error("Failed to save user data to localStorage:", error);
            }
        }
    }
);
