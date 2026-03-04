"use client";

import { useState } from 'react';
import { FiLoader, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

interface PaymentFormProps {
  userId: string;
  membershipType: string;
  amount: number;
  onSuccess?: (reference: string) => void;
  onError?: (error: string) => void;
}

export default function PaymentForm({ 
  userId, 
  membershipType, 
  amount, 
  onSuccess, 
  onError 
}: PaymentFormProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{
    reference: string;
    checkoutUrl: string;
    testMode: boolean;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePaymentSubmit = async () => {
    if (!selectedMethod || !phoneNumber) {
      setError('Please select a payment method and enter your phone number');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          membershipType,
          amount,
          userId,
          paymentMethod: selectedMethod,
          phoneNumber,
          customerName: '', // Will be fetched from user profile
          customerEmail: '', // Will be fetched from user profile
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCheckoutData({
          reference: data.reference,
          checkoutUrl: data.checkoutUrl,
          testMode: data.testMode || false,
        });
        onSuccess?.(data.reference);
      } else {
        throw new Error(data.message || 'Payment initialization failed');
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      const errorMessage = error.message || 'Payment failed. Please try again.';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const paymentMethods = [
    {
      id: 'azampay',
      name: 'AzamPay',
      description: 'Pay with mobile money or card',
      icon: '📱',
      color: 'bg-blue-500'
    },
    {
      id: 'tigopesa',
      name: 'Tigo Pesa',
      description: 'Pay with Tigo Pesa',
      icon: '💰',
      color: 'bg-green-500'
    },
    {
      id: 'mpesa',
      name: 'M-Pesa',
      description: 'Pay with M-Pesa',
      icon: '💳',
      color: 'bg-red-500'
    },
    {
      id: 'airtelmoney',
      name: 'Airtel Money',
      description: 'Pay with Airtel Money',
      icon: '📲',
      color: 'bg-orange-500'
    }
  ];

  if (checkoutData) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Initiated!</h3>
          <p className="text-gray-600 mb-4">
            Your payment reference is: <span className="font-mono font-bold">{checkoutData.reference}</span>
          </p>
          
          {checkoutData.checkoutUrl ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Click the button below to complete your payment:
              </p>
              <a
                href={checkoutData.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Complete Payment
              </a>
              {checkoutData.testMode && (
                <p className="text-xs text-yellow-600 bg-yellow-50 p-2 rounded">
                  ⚠️ Test Mode: This is a test transaction
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <FiAlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-yellow-800">Payment Gateway Unavailable</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      Please complete your payment using one of the following methods:
                    </p>
                    <div className="mt-2 space-y-1 text-xs text-yellow-700">
                      <p><strong>Reference:</strong> {checkoutData.reference}</p>
                      <p><strong>Amount:</strong> TZS {amount.toLocaleString()}</p>
                      <p><strong>Method:</strong> {selectedMethod}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              After payment completion, your membership will be activated automatically.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Complete Payment</h2>
      
      {/* Payment Summary */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-gray-900 mb-2">Payment Summary</h3>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Membership Type:</span>
            <span className="font-medium">{membershipType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Amount:</span>
            <span className="font-bold text-lg">TZS {amount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">Select Payment Method</h3>
        <div className="grid grid-cols-2 gap-3">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedMethod === method.id
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className={`w-12 h-12 ${method.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <span className="text-2xl">{method.icon}</span>
                </div>
                <p className="font-medium text-sm text-gray-900">{method.name}</p>
                <p className="text-xs text-gray-500 mt-1">{method.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Phone Number */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="+255 7xx xxx xxx"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          Enter the phone number for payment confirmation
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handlePaymentSubmit}
        disabled={!selectedMethod || !phoneNumber || isProcessing}
        className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        {isProcessing ? (
          <>
            <FiLoader className="w-4 h-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          'Proceed to Payment'
        )}
      </button>

      {/* Security Note */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-xs text-blue-800">
          🔒 Your payment information is secure and encrypted. TLA does not store your payment details.
        </p>
      </div>
    </div>
  );
}
