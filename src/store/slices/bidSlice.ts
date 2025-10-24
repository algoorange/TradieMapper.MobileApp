import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { bidService } from '@/services/api';
import { Bid } from '@/types';

interface BidState {
  bids: Bid[];
  myBids: Bid[];
  isLoading: boolean;
  error: string | null;
}

const initialState: BidState = {
  bids: [],
  myBids: [],
  isLoading: false,
  error: null,
};

// Async Thunks
export const createBid = createAsyncThunk(
  'bids/createBid',
  async ({ taskId, amount, message }: { taskId: string; amount: number; message: string }, { rejectWithValue }) => {
    try {
      const bid = await bidService.createBid(taskId, amount, message);
      return bid;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create bid');
    }
  }
);

export const fetchBidsByTask = createAsyncThunk(
  'bids/fetchBidsByTask',
  async (taskId: string, { rejectWithValue }) => {
    try {
      const bids = await bidService.getBidsByTask(taskId);
      return bids;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bids');
    }
  }
);

export const fetchMyBids = createAsyncThunk(
  'bids/fetchMyBids',
  async (_, { rejectWithValue }) => {
    try {
      const bids = await bidService.getMyBids();
      return bids;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch my bids');
    }
  }
);

export const acceptBid = createAsyncThunk(
  'bids/acceptBid',
  async (bidId: string, { rejectWithValue }) => {
    try {
      const bid = await bidService.acceptBid(bidId);
      return bid;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to accept bid');
    }
  }
);

export const rejectBid = createAsyncThunk(
  'bids/rejectBid',
  async (bidId: string, { rejectWithValue }) => {
    try {
      const bid = await bidService.rejectBid(bidId);
      return bid;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reject bid');
    }
  }
);

export const updateBid = createAsyncThunk(
  'bids/updateBid',
  async ({ bidId, amount, message }: { bidId: string; amount: number; message: string }, { rejectWithValue }) => {
    try {
      const bid = await bidService.updateBid(bidId, amount, message);
      return bid;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update bid');
    }
  }
);

export const deleteBid = createAsyncThunk(
  'bids/deleteBid',
  async (bidId: string, { rejectWithValue }) => {
    try {
      await bidService.deleteBid(bidId);
      return bidId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete bid');
    }
  }
);

// Slice
const bidSlice = createSlice({
  name: 'bids',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearBids: (state) => {
      state.bids = [];
    },
  },
  extraReducers: (builder) => {
    // Create bid
    builder
      .addCase(createBid.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBid.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bids.push(action.payload);
        state.myBids.push(action.payload);
      })
      .addCase(createBid.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch bids by task
    builder
      .addCase(fetchBidsByTask.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBidsByTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bids = action.payload;
      })
      .addCase(fetchBidsByTask.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch my bids
    builder
      .addCase(fetchMyBids.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyBids.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myBids = action.payload;
      })
      .addCase(fetchMyBids.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Accept bid
    builder
      .addCase(acceptBid.fulfilled, (state, action) => {
        const index = state.bids.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.bids[index] = action.payload;
        }
      });

    // Reject bid
    builder
      .addCase(rejectBid.fulfilled, (state, action) => {
        const index = state.bids.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.bids[index] = action.payload;
        }
      });

    // Update bid
    builder
      .addCase(updateBid.fulfilled, (state, action) => {
        const index = state.bids.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.bids[index] = action.payload;
        }
        const myIndex = state.myBids.findIndex(b => b.id === action.payload.id);
        if (myIndex !== -1) {
          state.myBids[myIndex] = action.payload;
        }
      });

    // Delete bid
    builder
      .addCase(deleteBid.fulfilled, (state, action) => {
        state.bids = state.bids.filter(b => b.id !== action.payload);
        state.myBids = state.myBids.filter(b => b.id !== action.payload);
      });
  },
});

export const { clearError, clearBids } = bidSlice.actions;
export default bidSlice.reducer;

