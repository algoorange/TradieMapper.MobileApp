export const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000/api';
export const SOCKET_URL = process.env.SOCKET_URL || 'ws://localhost:8000';
export const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || '';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: '@tradie_access_token',
  REFRESH_TOKEN: '@tradie_refresh_token',
  USER_DATA: '@tradie_user_data',
} as const;

export const TASK_CATEGORIES = [
  'Plumbing',
  'Electrical',
  'Carpentry',
  'Painting',
  'Cleaning',
  'Gardening',
  'Moving',
  'Handyman',
  'Renovation',
  'Other',
] as const;

export const BUDGET_TYPES = {
  FIXED: 'fixed',
  HOURLY: 'hourly',
} as const;

export const TASK_STATUS = {
  OPEN: 'open',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const BID_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
} as const;

export const USER_ROLES = {
  POSTER: 'poster',
  TASKER: 'tasker',
  BOTH: 'both',
} as const;

