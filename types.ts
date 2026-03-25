
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Transaction {
  id: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  merchant: string;
}
