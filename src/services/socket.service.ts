import { io, Socket } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SOCKET_URL, STORAGE_KEYS } from '@/config/constants';
import { Message } from '@/types';

class SocketService {
  private socket: Socket | null = null;
  private isConnected: boolean = false;

  async connect(): Promise<void> {
    if (this.isConnected) {
      return;
    }

    const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (!token) {
      throw new Error('No auth token available');
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket'],
    });

    this.socket.on('connect', () => {
      this.isConnected = true;
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      this.isConnected = false;
      console.log('Socket disconnected');
    });

    this.socket.on('error', (error: any) => {
      console.error('Socket error:', error);
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Join a chat room
  joinChatRoom(chatRoomId: string): void {
    if (!this.socket) return;
    this.socket.emit('join_room', { chatRoomId });
  }

  // Leave a chat room
  leaveChatRoom(chatRoomId: string): void {
    if (!this.socket) return;
    this.socket.emit('leave_room', { chatRoomId });
  }

  // Send a message
  sendMessage(chatRoomId: string, content: string, type: string = 'text'): void {
    if (!this.socket) return;
    this.socket.emit('send_message', { chatRoomId, content, type });
  }

  // Listen for new messages
  onMessage(callback: (message: Message) => void): void {
    if (!this.socket) return;
    this.socket.on('new_message', callback);
  }

  // Listen for typing indicator
  onTyping(callback: (data: { chatRoomId: string; userId: string; isTyping: boolean }) => void): void {
    if (!this.socket) return;
    this.socket.on('typing', callback);
  }

  // Send typing indicator
  sendTyping(chatRoomId: string, isTyping: boolean): void {
    if (!this.socket) return;
    this.socket.emit('typing', { chatRoomId, isTyping });
  }

  // Remove listener
  off(event: string): void {
    if (!this.socket) return;
    this.socket.off(event);
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  isSocketConnected(): boolean {
    return this.isConnected;
  }
}

export default new SocketService();

