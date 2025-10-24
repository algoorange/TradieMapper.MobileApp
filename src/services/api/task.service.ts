import apiClient from './client';
import { Task, PaginatedResponse, TaskFilters } from '@/types';

class TaskService {
  async getTasks(
    page: number = 1,
    pageSize: number = 20,
    filters?: TaskFilters
  ): Promise<PaginatedResponse<Task>> {
    const params = {
      page,
      pageSize,
      ...filters,
    };
    return apiClient.get<PaginatedResponse<Task>>('/tasks', { params });
  }

  async getTaskById(taskId: string): Promise<Task> {
    return apiClient.get<Task>(`/tasks/${taskId}`);
  }

  async createTask(taskData: Partial<Task>): Promise<Task> {
    return apiClient.post<Task>('/tasks', taskData);
  }

  async updateTask(taskId: string, taskData: Partial<Task>): Promise<Task> {
    return apiClient.patch<Task>(`/tasks/${taskId}`, taskData);
  }

  async deleteTask(taskId: string): Promise<void> {
    return apiClient.delete<void>(`/tasks/${taskId}`);
  }

  async getMyTasks(status?: string): Promise<Task[]> {
    const params = status ? { status } : {};
    return apiClient.get<Task[]>('/tasks/my-tasks', { params });
  }

  async getMyPostedTasks(): Promise<Task[]> {
    return apiClient.get<Task[]>('/tasks/posted');
  }

  async getMyAssignedTasks(): Promise<Task[]> {
    return apiClient.get<Task[]>('/tasks/assigned');
  }

  async uploadTaskImages(taskId: string, images: FormData): Promise<string[]> {
    return apiClient.uploadFile<string[]>(`/tasks/${taskId}/images`, images);
  }

  async searchTasks(query: string, filters?: TaskFilters): Promise<Task[]> {
    const params = { query, ...filters };
    return apiClient.get<Task[]>('/tasks/search', { params });
  }

  async getNearbyTasks(latitude: number, longitude: number, radius: number = 10): Promise<Task[]> {
    return apiClient.get<Task[]>('/tasks/nearby', {
      params: { latitude, longitude, radius },
    });
  }
}

export default new TaskService();

