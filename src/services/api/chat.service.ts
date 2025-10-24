import apiClient from './client';
import { ChatRoom, Message } from '@/types';

class ChatService {
  async getChatRooms(): Promise<ChatRoom[]> {
    return apiClient.get<ChatRoom[]>('/chat/rooms');
  }

  async getChatRoomById(chatRoomId: string): Promise<ChatRoom> {
    return apiClient.get<ChatRoom>(`/chat/rooms/${chatRoomId}`);
  }

  async getMessages(chatRoomId: string, page: number = 1, pageSize: number = 50): Promise<Message[]> {
    return apiClient.get<Message[]>(`/chat/rooms/${chatRoomId}/messages`, {
      params: { page, pageSize },
    });
  }

  async sendMessage(chatRoomId: string, content: string, type: string = 'text'): Promise<Message> {
    return apiClient.post<Message>(`/chat/rooms/${chatRoomId}/messages`, {
      content,
      type,
    });
  }

  async markAsRead(chatRoomId: string): Promise<void> {
    return apiClient.post<void>(`/chat/rooms/${chatRoomId}/read`);
  }

  async createChatRoom(taskId: string, participantId: string): Promise<ChatRoom> {
    return apiClient.post<ChatRoom>('/chat/rooms', {
      taskId,
      participantId,
    });
  }
}

export default new ChatService();

