export interface Expense {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  paymentMode: string;
}

export const CATEGORIES = [
  'Food',
  'Travel',
  'Rent',
  'Groceries',
  'Entertainment',
  'Utilities',
  'Shopping',
  'Miscellaneous',
] as const;

export const PAYMENT_MODES = ['Cash', 'UPI', 'Card', 'Bank'] as const;

export type Category = typeof CATEGORIES[number];
export type PaymentMode = typeof PAYMENT_MODES[number];
