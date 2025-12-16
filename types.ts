export interface Guest {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: string;
  relation: string;
  status: 'Accepted' | 'Pending' | 'Declined';
  table: string;
  dietary?: string;
  color: string;
  image?: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  status?: 'Booked' | 'Pending' | 'None';
  features?: string[];
}

export interface Task {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  status: 'Pending' | 'Completed' | 'Overdue';
}

export interface BudgetItem {
  id: string;
  name: string;
  estimated: number;
  actual: number;
  paid: number;
  status: 'Paid' | 'Deposit' | 'Pending';
  category: string;
}

export interface MoodItem {
  id: string;
  type: 'image' | 'quote' | 'note' | 'budget';
  src?: string;
  text?: string;
  label?: string;
  date?: string;
}
