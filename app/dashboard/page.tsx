// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useUnreadCount } from "@/contexts/UnreadCountContext";
import { FiUser, FiCalendar, FiMail, FiPhone, FiMapPin, FiBriefcase, FiCheckCircle, FiAlertCircle, FiArrowRight, FiCreditCard, FiBell } from "react-icons/fi";

type MembershipStatusResponse = {
  success: boolean;
  message?: string;
  cycle?: {
    year: number;
    startDate: string;
    dueDate: string;
    expiryDate: string;
  };
  plan?: {
    type: 'personal' | 'organization';
    newUser: boolean;
  };
  fees?: {
    baseAmount: number;
    penaltyAmount: number;
    totalDue: number;
    currency: string;
  };
  membership?: {
    membershipNumber: string;
    membershipType: string;
    status: string;
    paymentStatus: string;
    joinedDate: string;
    expiryDate: string;
    amountPaid: number | string;
  } | null;
  canAccessIdCard?: boolean;
};

const calculateProfileCompletion = (user: any) => {
  if (!user) return 0;
  
  console.log('📊 Dashboard Page - Calculating completion for user:', user.name, 'ID:', user.id);
  
  let completedFields = 0;
  const totalFields = 10; // Total number of important fields
  
  // Check personal info (using flat structure)
  if (user.name) { completedFields++; console.log('✓ Name'); }
  if (user.date_of_birth) { completedFields++; console.log('✓ Date of Birth'); }
  if (user.phone) { completedFields++; console.log('✓ Phone'); }
  if (user.address) { completedFields++; console.log('✓ Address'); }
  if (user.employment) {
    try {
      const employment = JSON.parse(user.employment || '{}');
      if (employment.occupation) { completedFields++; console.log('✓ Occupation'); }
    } catch (e) {
      console.log('❌ Failed to parse employment');
    }
  }
  if (user.education) {
    try {
      const education = JSON.parse(user.education || '[]');
      if (education.length > 0) { completedFields++; console.log('✓ Education'); }
    } catch (e) {
      console.log('❌ Failed to parse education');
    }
  }
  if (user.membership_status) { completedFields++; console.log('✓ Membership Status'); }
  if (user.profile_picture) { completedFields++; console.log('✓ Profile Picture'); }
  if (user.id_proof_path) { completedFields++; console.log('✓ ID Proof'); }
  
  const percentage = Math.round((completedFields / totalFields) * 100);
  console.log(`📈 Dashboard Page - Completed: ${completedFields}/${totalFields} = ${percentage}%`);
  
  return percentage;
};

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { unreadCount } = useUnreadCount();
  const router = useRouter();
  const [profileCompletion, setProfileCompletion] = useState(0);
  const [membershipStatus, setMembershipStatus] = useState<MembershipStatusResponse | null>(null);
  const [isMembershipLoading, setIsMembershipLoading] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [isEventsLoading, setIsEventsLoading] = useState(true);

  useEffect(() => {
    console.log('[Dashboard] Authentication check - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated);
    if (!isLoading && !isAuthenticated) {
      console.log('[Dashboard] User not authenticated, redirecting to login');
      router.push('/auth/login');
    } else if (!isLoading && isAuthenticated) {
      console.log('[Dashboard] User authenticated, staying on dashboard');
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      const completion = calculateProfileCompletion(user);
      setProfileCompletion(completion);
      fetchMembershipStatus();
      fetchUpcomingEvents();
    }
  }, [user]);

  const fetchMembershipStatus = async () => {
    setIsMembershipLoading(true);
    try {
      const response = await fetch('/api/membership/status', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setMembershipStatus(data);
      }
    } catch (error) {
      console.error('Error fetching membership status:', error);
    } finally {
      setIsMembershipLoading(false);
    }
  };

  const fetchUpcomingEvents = async () => {
    setIsEventsLoading(true);
    try {
      const response = await fetch('/api/events?upcoming=true&limit=3', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setUpcomingEvents(data.events || []);
      }
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
    } finally {
      setIsEventsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's what's happening with your TLA membership.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Profile Completion */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <FiUser className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Profile Completion</p>
                <p className="text-2xl font-bold text-gray-900">{profileCompletion}%</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${profileCompletion}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Membership Status */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <FiCheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Membership Status</p>
                <p className="text-2xl font-bold text-gray-900">
                  {membershipStatus?.membership?.status || 'Unknown'}
                </p>
              </div>
            </div>
          </div>

          {/* Unread Messages */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <FiBell className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Unread Messages</p>
                <p className="text-2xl font-bold text-gray-900">{unreadCount}</p>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <FiCalendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingEvents.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Membership Card */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Membership Card</h2>
            {membershipStatus?.canAccessIdCard ? (
              <div className="space-y-4">
                <p className="text-gray-600">Access your digital membership card</p>
                <button
                  onClick={() => router.push('/dashboard/membership-card')}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <FiUser className="mr-2" />
                  View Membership Card
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center text-yellow-600">
                  <FiAlertCircle className="mr-2" />
                  <p className="text-sm">Complete your profile and membership payment to access your digital card</p>
                </div>
                <button
                  onClick={() => router.push('/dashboard/complete-profile')}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  Complete Profile
                </button>
              </div>
            )}
          </div>

          {/* Payment Status */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Status</h2>
            {isMembershipLoading ? (
              <div className="flex items-center justify-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-green-500"></div>
              </div>
            ) : (
              <div className="space-y-4">
                {membershipStatus?.fees ? (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Amount:</span>
                        <span className="font-medium">{membershipStatus.fees.baseAmount} {membershipStatus.fees.currency}</span>
                      </div>
                      {membershipStatus.fees.penaltyAmount > 0 && (
                        <div className="flex justify-between text-red-600">
                          <span>Penalty:</span>
                          <span className="font-medium">{membershipStatus.fees.penaltyAmount} {membershipStatus.fees.currency}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Due:</span>
                        <span>{membershipStatus.fees.totalDue} {membershipStatus.fees.currency}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push('/dashboard/payment')}
                      className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center"
                    >
                      <FiCreditCard className="mr-2" />
                      Make Payment
                    </button>
                  </>
                ) : (
                  <p className="text-gray-600">No payments due at this time.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
            <button
              onClick={() => router.push('/dashboard/events')}
              className="text-green-600 hover:text-green-700 font-medium flex items-center"
            >
              View All
              <FiArrowRight className="ml-1" />
            </button>
          </div>
          {isEventsLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-green-500"></div>
            </div>
          ) : upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900">{event.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{event.date}</p>
                  <p className="text-sm text-gray-500 mt-2">{event.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No upcoming events scheduled.</p>
          )}
        </div>
      </div>
    </div>
  );
}
