import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutDashboard, Home, Star, CheckCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Flex Living Reviews Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage guest reviews, approve content for public display, and gain insights into property performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Link href="/dashboard">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full border-2 hover:border-blue-200">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <LayoutDashboard className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Manager Dashboard</CardTitle>
                <CardDescription className="text-base">
                  Review, filter, and approve guest reviews for public display
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    View all reviews from Hostaway
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Filter by property, rating, and status
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Approve reviews for public display
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Track performance metrics
                  </li>
                </ul>
              </CardContent>
            </Card>
          </Link>  
        </div>


        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Ready to manage your reviews?</p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
