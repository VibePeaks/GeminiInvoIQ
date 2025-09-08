// Type definitions for the InvoIQ application

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  clientId: string;
  invoiceNumber: string;
  title: string;
  description?: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  issueDate: Date;
  dueDate: Date;
  items: InvoiceItem[];
  taxAmount?: number;
  discountAmount?: number;
  notes?: string;
  paymentTerms?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface StatementOfWork {
  id: string;
  clientId: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  totalValue?: number;
  currency?: string;
  milestones?: Milestone[];
  deliverables?: string[];
  terms?: string;
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  status: 'pending' | 'in_progress' | 'completed';
  value?: number;
}

export interface Reminder {
  id: string;
  clientId: string;
  invoiceId?: string;
  sowId?: string;
  type: 'payment_due' | 'milestone_due' | 'follow_up' | 'custom';
  title: string;
  description?: string;
  dueDate: Date;
  status: 'active' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  emailVerified: boolean;
  createdAt?: Date;
}

export interface AppSettings {
  currency: string;
  timezone: string;
  dateFormat: string;
  theme: 'light' | 'dark' | 'system';
  notifications: {
    emailReminders: boolean;
    pushNotifications: boolean;
    paymentReminders: boolean;
  };
}

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  ClientList: undefined;
  ClientForm: { clientId?: string };
  InvoiceList: undefined;
  InvoiceForm: { invoiceId?: string };
  InvoiceDetail: { invoiceId: string };
  SoWList: undefined;
  SoWDetail: { sowId: string };
  UploadSoW: undefined;
  ReminderList: undefined;
};

// Form types
export interface ClientFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: Client['address'];
}

export interface InvoiceFormData {
  clientId: string;
  title: string;
  description?: string;
  items: Omit<InvoiceItem, 'id'>[];
  dueDate: Date;
  taxAmount?: number;
  discountAmount?: number;
  notes?: string;
  paymentTerms?: string;
}

export interface SoWFormData {
  clientId: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  totalValue?: number;
  currency?: string;
  milestones?: Omit<Milestone, 'id'>[];
  deliverables?: string[];
  terms?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Filter and search types
export interface ClientFilters {
  search?: string;
  company?: string;
  sortBy?: 'name' | 'email' | 'company' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface InvoiceFilters {
  clientId?: string;
  status?: Invoice['status'];
  dateRange?: {
    start: Date;
    end: Date;
  };
  search?: string;
  sortBy?: 'issueDate' | 'dueDate' | 'amount' | 'status';
  sortOrder?: 'asc' | 'desc';
}

export interface SoWFilters {
  clientId?: string;
  status?: StatementOfWork['status'];
  dateRange?: {
    start: Date;
    end: Date;
  };
  search?: string;
  sortBy?: 'title' | 'startDate' | 'endDate' | 'status';
  sortOrder?: 'asc' | 'desc';
}
