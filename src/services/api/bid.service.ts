import apiClient from './client';
import { Bid } from '@/types';

class BidService {
  async createBid(taskId: string, amount: number, message: string): Promise<Bid> {
    return apiClient.post<Bid>('/bids', { taskId, amount, message });
  }

  async getBidsByTask(taskId: string): Promise<Bid[]> {
    return apiClient.get<Bid[]>(`/tasks/${taskId}/bids`);
  }

  async getMyBids(): Promise<Bid[]> {
    return apiClient.get<Bid[]>('/bids/my-bids');
  }

  async acceptBid(bidId: string): Promise<Bid> {
    return apiClient.post<Bid>(`/bids/${bidId}/accept`);
  }

  async rejectBid(bidId: string): Promise<Bid> {
    return apiClient.post<Bid>(`/bids/${bidId}/reject`);
  }

  async updateBid(bidId: string, amount: number, message: string): Promise<Bid> {
    return apiClient.patch<Bid>(`/bids/${bidId}`, { amount, message });
  }

  async deleteBid(bidId: string): Promise<void> {
    return apiClient.delete<void>(`/bids/${bidId}`);
  }
}

export default new BidService();

