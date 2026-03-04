'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Clock, Mail } from 'lucide-react'

export default function PendingApprovalPage() {
  const router = useRouter()

  useEffect(() => {
    // Check if user is already logged in and approved
    const checkAuthStatus = async () => {
      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include',
        })
        
        if (response.ok) {
          const data = await response.json()
          if (data.user && data.user.isApproved) {
            // User is approved, redirect to dashboard
            router.push('/dashboard')
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      }
    }

    checkAuthStatus()
  }, [router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 mb-4">
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Account Pending Approval
            </CardTitle>
            <CardDescription className="text-gray-600">
              Your registration has been received and is currently under review
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">What happens next?</p>
                  <ul className="list-disc list-inside space-y-1 text-blue-700">
                    <li>Our administrators will review your registration</li>
                    <li>You'll receive an email when approved</li>
                    <li>Typically takes 1-2 business days</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-800">
                  <p className="font-medium mb-1">While you wait:</p>
                  <ul className="list-disc list-inside space-y-1 text-green-700">
                    <li>Explore our about page</li>
                    <li>Learn about membership benefits</li>
                    <li>Check out upcoming events</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center space-y-3">
              <p className="text-sm text-gray-600">
                Questions? Contact us at{' '}
                <a 
                  href="mailto:hassansamatua60@gmail.com" 
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  hassansamatua60@gmail.com
                </a>
              </p>
              
              <div className="space-y-2">
                <Button 
                  onClick={() => router.push('/')}
                  className="w-full"
                  variant="outline"
                >
                  Back to Home
                </Button>
                
                <Button 
                  onClick={() => window.location.reload()}
                  className="w-full"
                  variant="secondary"
                >
                  Check Approval Status
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
