import { NextResponse } from 'next/server';
import { mockReviews } from '@/lib/mock-reviews';

let reviewsMock: any[] = [];

if (reviewsMock.length === 0) {
  reviewsMock = mockReviews.map(r => {
    const avg =
      r.reviewCategory.length > 0
        ? r.reviewCategory.reduce((s, c) => s + c.rating, 0) / r.reviewCategory.length
        : r.rating || 0;

    return {
      id: r.id.toString(),
      guest_name: r.guestName,
      listing_name: r.listingName,
      public_review: r.publicReview,
      submitted_at: r.submittedAt,
      channel: 'Airbnb',
      approved: false,
      categories: r.reviewCategory,
      average_rating: avg
    };
  });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const approvedParam = url.searchParams.get('approved'); 
  const listingParam = url.searchParams.get('listing');

  let filtered = [...reviewsMock];

  if (approvedParam === 'true') {
    filtered = filtered.filter(r => r.approved);
  } else if (approvedParam === 'false') {
    filtered = filtered.filter(r => !r.approved);
  }

  if (listingParam) {
    filtered = filtered.filter(r => r.listing_name === listingParam);
  }

  return NextResponse.json({ status: 'success', result: filtered });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const review = reviewsMock.find(r => r.id === body.id);

    if (!review) {
      return NextResponse.json(
        { status: 'error', message: 'Review not found' },
        { status: 404 }
      );
    }

    review.approved = body.approved;

    return NextResponse.json({
      status: 'success',
      result: review
    });
  } catch (error) {
    console.error('PATCH error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Failed to update review' },
      { status: 500 }
    );
  }
}
