import { ClassSchedule } from './types';

/** Kapasiti 0 bermaksud kapasiti belum ditetapkan, jadi slot dianggap masih dibuka. */
export const hasCapacityLimit = (cls: ClassSchedule) => cls.capacity > 0;

export const spotsRemaining = (cls: ClassSchedule) =>
  hasCapacityLimit(cls) ? Math.max(0, cls.capacity - cls.filled) : Infinity;

export const isClassFull = (cls: ClassSchedule) => spotsRemaining(cls) === 0;

export const isClassAlmostFull = (cls: ClassSchedule) => {
  const left = spotsRemaining(cls);
  return left > 0 && left <= 3;
};

export const classStatus = (cls: Pick<ClassSchedule, 'capacity' | 'filled'>): ClassSchedule['status'] => {
  if (cls.capacity <= 0) return 'Dibuka';
  if (cls.filled >= cls.capacity) return 'Penuh';
  if (cls.filled >= cls.capacity - 2) return 'Hampir Penuh';
  return 'Dibuka';
};

/** Slot tanpa program (programId kosong) boleh dipilih untuk mana-mana program. */
export const classMatchesProgram = (cls: ClassSchedule, programId: string) =>
  cls.programId === programId || cls.programId === '';
