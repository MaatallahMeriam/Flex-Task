import { NextResponse } from 'next/server';
import { mockReviews } from '@/lib/mock-reviews';
import { HostawayReview } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const normalized = mockReviews.map((review: HostawayReview) => {
    const avg =
      review.reviewCategory.length > 0
        ? review.reviewCategory.reduce((s, c) => s + c.rating, 0) /
          review.reviewCategory.length
        : review.rating || 0;

    return {
      id: review.id.toString(),
      external_id: review.id,
      type: review.type,
      status: review.status,
      rating: review.rating,
      public_review: review.publicReview,
      guest_name: review.guestName,
      listing_name: review.listingName,
      channel: 'Airbnb',
      submitted_at: review.submittedAt,
      approved: false,
      categories: review.reviewCategory,
      average_rating: avg
    };
  });

  return NextResponse.json({
    status: 'success',
    result: normalized
  });
}
