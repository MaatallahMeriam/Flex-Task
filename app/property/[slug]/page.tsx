'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Wifi, Tv, Wind, Coffee } from 'lucide-react';
import { ReviewWithCategories } from '@/lib/types';

export default function PropertyPage() {
  const params = useParams();
  const listingSlug = params.slug as string;
  const listingName = decodeURIComponent(listingSlug);

  const [reviews, setReviews] = useState<ReviewWithCategories[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApprovedReviews();
  }, [listingName]);

  const fetchApprovedReviews = async () => {
    try {
      const response = await fetch(`/api/reviews?approved=true&listing=${encodeURIComponent(listingName)}`);

      const data = await response.json();
      if (data.status === 'success') {
        setReviews(data.result);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.average_rating || 0), 0) / reviews.length
    : 0;

  const categoryAverages = reviews.length > 0
    ? reviews.reduce((acc, review) => {
        review.categories?.forEach(cat => {
          if (!acc[cat.category]) {
            acc[cat.category] = { total: 0, count: 0 };
          }
          acc[cat.category].total += cat.rating;
          acc[cat.category].count += 1;
        });
        return acc;
      }, {} as Record<string, { total: number; count: number }>)
    : {};

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[400px] bg-gradient-to-r from-gray-800 to-gray-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-6xl mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{listingName}</h1>
            <div className="flex items-center gap-4 text-lg">
              <div className="flex items-center gap-1">
                <MapPin className="w-5 h-5" />
                <span>London, UK</span>
              </div>
              {averageRating > 0 && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{averageRating.toFixed(1)}</span>
                    <span className="text-gray-200">({reviews.length} reviews)</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">About this property</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Experience luxury living in the heart of London. This beautifully designed apartment offers
                modern amenities, stunning views, and easy access to the city's best attractions. Perfect
                for both short and extended stays.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Wifi, label: 'High-Speed WiFi' },
                  { icon: Tv, label: 'Smart TV' },
                  { icon: Wind, label: 'Air Conditioning' },
                  { icon: Coffee, label: 'Coffee Maker' }
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </div>
            </section>

            {reviews.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Guest Reviews</h2>
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold">{averageRating.toFixed(1)}</span>
                    <span className="text-gray-600">/ 10</span>
                  </div>
                </div>

                {Object.keys(categoryAverages).length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {Object.entries(categoryAverages).map(([category, { total, count }]) => (
                      <div key={category} className="p-4 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600 capitalize mb-1">
                          {category.replace(/_/g, ' ')}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-lg">{(total / count).toFixed(1)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-6">
                  {reviews.map(review => (
                    <Card key={review.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-semibold text-lg">{review.guest_name}</div>
                            <div className="text-sm text-gray-600">
                              {new Date(review.submitted_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </div>
                          </div>
                          {review.average_rating && (
                            <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-semibold">{review.average_rating.toFixed(1)}</span>
                            </div>
                          )}
                        </div>

                        <p className="text-gray-700 leading-relaxed">{review.public_review}</p>

                        {review.categories && review.categories.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {review.categories.map((cat, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {cat.category.replace(/_/g, ' ')}: {cat.rating}/10
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-6">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{averageRating > 0 ? averageRating.toFixed(1) : 'New'}</span>
                  {reviews.length > 0 && (
                    <span className="text-gray-600">({reviews.length} reviews)</span>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
