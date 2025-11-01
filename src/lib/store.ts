import { atom } from 'jotai';
import { mockUser } from './mock-data';
import type { UserData } from './types';

export const userAtom = atom<UserData>(mockUser);
