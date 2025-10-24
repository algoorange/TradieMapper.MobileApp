// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  role: 'poster' | 'tasker' | 'both';
  rating?: number;
  reviewCount?: number;
  bio?: string;
  skills?: string;
  createdAt: string;
  location?: Location;
}

// Location Types
export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postcode?: string;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  location: Location;
  budget: number;
  budgetType: 'fixed' | 'hourly';
  status: 'open' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  posterId: string;
  poster?: User;
  taskerId?: string;
  tasker?: User;
  images?: string[];
  deadline?: string;
  createdAt: string;
  updatedAt: string;
  bidCount?: number;
}

// Bid Types
export interface Bid {
  id: string;
  taskId: string;
  taskerId: string;
  tasker?: User;
  amount: number;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

// Chat Types
export interface ChatRoom {
  id: string;
  taskId: string;
  task?: Task;
  participants: string[];
  lastMessage?: Message;
  unreadCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  sender?: User;
  content: string;
  type: 'text' | 'image' | 'system';
  createdAt: string;
  read: boolean;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'poster' | 'tasker' | 'both';
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  TaskDetail: { taskId: string };
  CreateTask: undefined;
  EditTask: { taskId: string };
  EditProfile: undefined;
  Profile: { userId: string };
  Chat: { chatRoomId: string };
  BidList: { taskId: string };
  Reviews: { userId?: string };
  WriteReview: { taskId: string; revieweeId: string; taskerName?: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Browse: undefined;
  MyTasks: undefined;
  Messages: undefined;
  Profile: undefined;
};

// Filter Types
export interface TaskFilters {
  category?: string;
  minBudget?: number;
  maxBudget?: number;
  location?: Location;
  radius?: number;
  sortBy?: 'recent' | 'budget_high' | 'budget_low' | 'nearest';
}

