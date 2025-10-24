import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { chatService } from '@/services/api';
import { ChatRoom, Message } from '@/types';

interface ChatState {
  chatRooms: ChatRoom[];
  currentChatRoom: ChatRoom | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  chatRooms: [],
  currentChatRoom: null,
  messages: [],
  isLoading: false,
  error: null,
};

// Async Thunks
export const fetchChatRooms = createAsyncThunk(
  'chat/fetchChatRooms',
  async (_, { rejectWithValue }) => {
    try {
      const chatRooms = await chatService.getChatRooms();
      return chatRooms;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch chat rooms');
    }
  }
);

export const fetchChatRoomById = createAsyncThunk(
  'chat/fetchChatRoomById',
  async (chatRoomId: string, { rejectWithValue }) => {
    try {
      const chatRoom = await chatService.getChatRoomById(chatRoomId);
      return chatRoom;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch chat room');
    }
  }
);

export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async ({ chatRoomId, page = 1, pageSize = 50 }: { chatRoomId: string; page?: number; pageSize?: number }, { rejectWithValue }) => {
    try {
      const messages = await chatService.getMessages(chatRoomId, page, pageSize);
      return messages;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch messages');
    }
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ chatRoomId, content, type = 'text' }: { chatRoomId: string; content: string; type?: string }, { rejectWithValue }) => {
    try {
      const message = await chatService.sendMessage(chatRoomId, content, type);
      return message;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send message');
    }
  }
);

export const createChatRoom = createAsyncThunk(
  'chat/createChatRoom',
  async ({ taskId, participantId }: { taskId: string; participantId: string }, { rejectWithValue }) => {
    try {
      const chatRoom = await chatService.createChatRoom(taskId, participantId);
      return chatRoom;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create chat room');
    }
  }
);

export const markAsRead = createAsyncThunk(
  'chat/markAsRead',
  async (chatRoomId: string, { rejectWithValue }) => {
    try {
      await chatService.markAsRead(chatRoomId);
      return chatRoomId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to mark as read');
    }
  }
);

// Slice
const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    setCurrentChatRoom: (state, action: PayloadAction<ChatRoom | null>) => {
      state.currentChatRoom = action.payload;
    },
    updateChatRoomLastMessage: (state, action: PayloadAction<{ chatRoomId: string; message: Message }>) => {
      const room = state.chatRooms.find(r => r.id === action.payload.chatRoomId);
      if (room) {
        room.lastMessage = action.payload.message;
        room.updatedAt = action.payload.message.createdAt;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch chat rooms
    builder
      .addCase(fetchChatRooms.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchChatRooms.fulfilled, (state, action) => {
        state.isLoading = false;
        state.chatRooms = action.payload;
      })
      .addCase(fetchChatRooms.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch chat room by ID
    builder
      .addCase(fetchChatRoomById.fulfilled, (state, action) => {
        state.currentChatRoom = action.payload;
      });

    // Fetch messages
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages = action.payload;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Send message
    builder
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
      });

    // Create chat room
    builder
      .addCase(createChatRoom.fulfilled, (state, action) => {
        state.chatRooms.unshift(action.payload);
        state.currentChatRoom = action.payload;
      });

    // Mark as read
    builder
      .addCase(markAsRead.fulfilled, (state, action) => {
        const room = state.chatRooms.find(r => r.id === action.payload);
        if (room) {
          room.unreadCount = 0;
        }
      });
  },
});

export const { clearError, addMessage, clearMessages, setCurrentChatRoom, updateChatRoomLastMessage } = chatSlice.actions;
export default chatSlice.reducer;

