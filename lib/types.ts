export interface ReviewCategory {
  category: string;
  rating: number;
}

export interface HostawayReview {
  id: number;
  type: string;
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: ReviewCategory[];
  submittedAt: string;
  guestName: string;
  listingName: string;
}

export interface NormalizedReview {
  id?: string;
  external_id: number;
  type: string;
  status: string;
  rating: number | null;
  public_review: string;
  guest_name: string;
  listing_name: string;
  channel: string;
  submitted_at: string;
  approved: boolean;
  categories: ReviewCategory[];
  average_rating?: number;
}

export interface ReviewWithCategories extends NormalizedReview {
  review_categories?: {
    category: string;
    rating: number;
  }[];
}

export interface DashboardStats {
  total: number;
  approved: number;
  pending: number;
  averageRating: number;
  byListing: Record<string, number>;
  byChannel: Record<string, number>;
}
