import apiClient from './client';

export interface Review {
  id: string;
  taskId: string;
  reviewerId: string;
  reviewer: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  revieweeId: string;
  rating: number;
  comment: string;
  createdAt: string;
  task?: {
    id: string;
    title: string;
  };
}

export interface CreateReviewData {
  taskId: string;
  revieweeId: string;
  rating: number;
  comment: string;
}

export interface GetReviewsParams {
  user_id?: string;
  task_id?: string;
  page?: number;
  pageSize?: number;
}

export interface ReviewsResponse {
  reviews: Review[];
  total?: number;
  page?: number;
  pageSize?: number;
  averageRating?: number;
}

const reviewService = {
  /**
   * Get reviews for a user or task
   */
  getReviews: async (params: GetReviewsParams): Promise<ReviewsResponse> => {
    const response = await apiClient.get<ReviewsResponse>('/reviews', { params });
    return response.data;
  },

  /**
   * Get a specific review by ID
   */
  getReviewById: async (reviewId: string): Promise<Review> => {
    const response = await apiClient.get<Review>(`/reviews/${reviewId}`);
    return response.data;
  },

  /**
   * Create a new review
   */
  createReview: async (data: CreateReviewData): Promise<Review> => {
    const response = await apiClient.post<Review>('/reviews', data);
    return response.data;
  },

  /**
   * Update a review
   */
  updateReview: async (reviewId: string, data: Partial<CreateReviewData>): Promise<Review> => {
    const response = await apiClient.patch<Review>(`/reviews/${reviewId}`, data);
    return response.data;
  },

  /**
   * Delete a review
   */
  deleteReview: async (reviewId: string): Promise<void> => {
    await apiClient.delete(`/reviews/${reviewId}`);
  },

  /**
   * Get reviews for a specific user
   */
  getUserReviews: async (userId: string, page = 1, pageSize = 20): Promise<ReviewsResponse> => {
    return reviewService.getReviews({ user_id: userId, page, pageSize });
  },

  /**
   * Get reviews for a specific task
   */
  getTaskReviews: async (taskId: string, page = 1, pageSize = 20): Promise<ReviewsResponse> => {
    return reviewService.getReviews({ task_id: taskId, page, pageSize });
  },

  /**
   * Check if user can review a task
   */
  canReviewTask: async (taskId: string): Promise<{ canReview: boolean; reason?: string }> => {
    const response = await apiClient.get<{ canReview: boolean; reason?: string }>(`/reviews/can-review/${taskId}`);
    return response.data;
  },
};

export default reviewService;

