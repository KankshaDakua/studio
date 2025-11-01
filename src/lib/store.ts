'use client';
import { atom } from 'jotai';
import { mockUser } from './mock-data';
import type { UserData } from './types';

const getInitialUser = (): UserData => {
    if (typeof window === 'undefined') {
        return mockUser;
    }
    try {
        const item = window.localStorage.getItem('smart-save-user');
        return item ? JSON.parse(item) : mockUser;
    } catch (error) {
        console.error(error);
        return mockUser;
    }
};

const baseUserAtom = atom<UserData>(getInitialUser());

export const userAtom = atom(
    (get) => get(baseUserAtom),
    (get, set, newUser: UserData | ((prev: UserData) => UserData)) => {
        const updatedUser = typeof newUser === 'function' ? newUser(get(baseUserAtom)) : newUser;
        set(baseUserAtom, updatedUser);
        if (typeof window !== 'undefined') {
            try {
                window.localStorage.setItem('smart-save-user', JSON.stringify(updatedUser));
            } catch (error) {
                console.error(error);
            }
        }
    }
);
