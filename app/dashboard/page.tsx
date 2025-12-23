'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Star, CheckCircle, XCircle, RefreshCw, TrendingUp, Building, MessageSquare } from 'lucide-react';
import { ReviewWithCategories, DashboardStats } from '@/lib/types';
import { toast } from 'sonner';
import Link from 'next/link';

export default function DashboardPage() {
  const [reviews, setReviews] = useState<ReviewWithCategories[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [filter, setFilter] = useState({
    status: 'all',
    listing: 'all',
    sortBy: 'date'
  });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchReviews();
    fetchStats();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      const data = await response.json();
      if (data.status === 'success') {
        setReviews(data.result);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/reviews/stats');
      const data = await response.json();
      if (data.status === 'success') {
        setStats(data.result);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const syncReviews = async () => {
  setSyncing(true);
  await fetchReviews();
  await fetchStats();
  toast.success('Mock reviews loaded');
  setSyncing(false);
};


  const toggleApproval = async (reviewId: string, currentStatus: boolean) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: reviewId, approved: !currentStatus })
      });

      const data = await response.json();
      if (data.status === 'success') {
        toast.success(`Review ${!currentStatus ? 'approved' : 'unapproved'}`);
        fetchReviews();
        fetchStats();
      }
    } catch (error) {
      console.error('Error updating review:', error);
      toast.error('Failed to update review');
    }
  };

  const filteredReviews = reviews.filter(review => {
    if (filter.status === 'approved' && !review.approved) return false;
    if (filter.status === 'pending' && review.approved) return false;
    if (filter.listing !== 'all' && review.listing_name !== filter.listing) return false;
    if (searchTerm && !review.public_review.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !review.guest_name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (filter.sortBy === 'date') {
      return new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime();
    }
    if (filter.sortBy === 'rating') {
      return (b.average_rating || 0) - (a.average_rating || 0);
    }
    return 0;
  });

  const uniqueListings = Array.from(new Set(reviews.map(r => r.listing_name)));

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="w-8 h-8 animate-spin text-gray-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reviews Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage and approve guest reviews</p>
          </div>
          
        </div>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Reviews</CardTitle>
                <MessageSquare className="w-4 h-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total}</div>
              </CardContent>
            </Card>

            

           

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Avg Rating</CardTitle>
                <TrendingUp className="w-4 h-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</div>
                <div className="flex items-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(stats.averageRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Filter and sort reviews</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              <Select value={filter.status} onValueChange={(value) => setFilter({ ...filter, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reviews</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filter.listing} onValueChange={(value) => setFilter({ ...filter, listing: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Listing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Listings</SelectItem>
                  {uniqueListings.map(listing => (
                    <SelectItem key={listing} value={listing}>{listing}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filter.sortBy} onValueChange={(value) => setFilter({ ...filter, sortBy: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date (Newest)</SelectItem>
                  <SelectItem value="rating">Rating (Highest)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No reviews found. Click "Sync Reviews" to import reviews.
              </CardContent>
            </Card>
          ) : (
            filteredReviews.map(review => (
              <Card key={review.id} className={review.approved ? 'border-green-200 bg-green-50/30' : ''}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Building className="w-4 h-4 text-gray-500" />
                        <Link href={`/property/${encodeURIComponent(review.listing_name)}`}>
                          {review.listing_name}
                        </Link>

                      </div>
                      <CardDescription>
                        <span className="font-medium">{review.guest_name}</span>
                        <span className="mx-2">•</span>
                        <span>{new Date(review.submitted_at).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <Badge variant="outline">{review.channel}</Badge>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {review.average_rating && (
                        <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-sm">{review.average_rating.toFixed(1)}</span>
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant={review.approved ? 'default' : 'outline'}
                        onClick={() => toggleApproval(String(review.id), review.approved)}

                      >
                        {review.approved ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approved
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 mr-1" />
                            Approve
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{review.public_review}</p>

                  {review.categories && review.categories.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {review.categories.map((cat, idx) => (
                        <div key={idx} className="flex flex-col p-2 bg-gray-50 rounded">
                          <span className="text-xs text-gray-600 capitalize">
                            {cat.category.replace(/_/g, ' ')}
                          </span>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{cat.rating}/10</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
