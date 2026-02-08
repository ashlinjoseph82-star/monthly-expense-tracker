import { Expense } from '../types/expense';

const STORAGE_KEY = 'monthly_expenses';

export const getExpenses = (): Expense[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as Expense[];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveExpenses = (expenses: Expense[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const addExpense = (expense: Expense): void => {
  const expenses = getExpenses();
  expenses.push(expense);
  saveExpenses(expenses);
};

export const updateExpense = (id: string, updatedExpense: Expense): void => {
  const expenses = getExpenses();
  const index = expenses.findIndex((exp) => exp.id === id);
  if (index !== -1) {
    expenses[index] = updatedExpense;
    saveExpenses(expenses);
  }
};

export const deleteExpense = (id: string): void => {
  const expenses = getExpenses();
  const filtered = expenses.filter((exp) => exp.id !== id);
  saveExpenses(filtered);
};

export const clearMonthExpenses = (year: number, month: number): void => {
  const expenses = getExpenses();
  const filtered = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return !(expDate.getFullYear() === year && expDate.getMonth() === month);
  });
  saveExpenses(filtered);
};
