'use client';

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface PaymentData {
  email: string
  amount: number
  reference: string
}

interface PaymentFailedProps {
  data: PaymentData
  onReset: () => void
}

export default function PaymentFailed({ data, onReset }: PaymentFailedProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 rounded-full p-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-red-900 mb-2">Payment Failed</h1>
          <p className="text-red-700 mb-6">Your payment could not be processed. Please try again.</p>

          <div className="bg-red-50 rounded-lg p-4 mb-6 space-y-3 text-left">
            <div>
              <p className="text-sm text-red-600 font-medium">Email</p>
              <p className="text-red-900 font-semibold">{data.email}</p>
            </div>
            <div>
              <p className="text-sm text-red-600 font-medium">Amount</p>
              <p className="text-red-900 font-semibold">₦{data.amount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-red-600 font-medium">Reference</p>
              <p className="text-red-900 font-semibold">{data.reference}</p>
            </div>
          </div>

          <Button
            onClick={onReset}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 h-10"
          >
            Try Again
          </Button>
        </div>
      </Card>
    </main>
  )
}
