import { type Transaction } from '../types/Transaction';

const STORAGE_KEY = 'finmate_transactions';

export const saveTransactions = (data: Transaction[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const loadTransactions = (): Transaction[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};