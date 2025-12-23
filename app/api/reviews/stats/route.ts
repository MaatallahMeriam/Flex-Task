import { NextResponse } from 'next/server';
import { mockReviews } from '@/lib/mock-reviews';

export const dynamic = 'force-dynamic';

export async function GET() {
  const reviews = mockReviews;

  const stats = {
    total: reviews.length,
    approved: 0,
    pending: reviews.length,
    averageRating: 0,
    byListing: {} as Record<string, number>,
    byChannel: {} as Record<string, number>
  };

  let totalRating = 0;
  let ratingCount = 0;

  reviews.forEach(r => {
    stats.byListing[r.listingName] =
      (stats.byListing[r.listingName] || 0) + 1;

    stats.byChannel['Airbnb'] =
      (stats.byChannel['Airbnb'] || 0) + 1;

   
    if (r.reviewCategory.length > 0) {
      const avg =
        r.reviewCategory.reduce((s, c) => s + c.rating, 0) /
        r.reviewCategory.length;
      totalRating += avg;
      ratingCount++;
    } else if (r.rating) {
      totalRating += r.rating;
      ratingCount++;
    }
  });

  stats.averageRating =
    ratingCount > 0 ? totalRating / ratingCount : 0;

  return NextResponse.json({
    status: 'success',
    result: stats
  });
}
