import { NextResponse } from 'next/server';

const mockReviews = [
  { listing_name: 'Apartment A' },
  { listing_name: 'Apartment B' },
  { listing_name: 'Apartment A' },
  { listing_name: 'Studio C' },
];

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const uniqueListings = Array.from(
      new Set(mockReviews.map(r => r.listing_name))
    );

    return NextResponse.json({
      status: 'success',
      result: uniqueListings
    });

  } catch (error) {
    console.error('Error fetching listings:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Failed to fetch listings'
      },
      { status: 500 }
    );
  }
}
