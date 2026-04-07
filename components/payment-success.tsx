'use client';

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

interface PaymentData {
  email: string
  amount: number
  reference: string
}

interface PaymentSuccessProps {
  data: PaymentData
  onReset: () => void
}

export default function PaymentSuccess({ data, onReset }: PaymentSuccessProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-green-900 mb-2">Payment Successful</h1>
          <p className="text-green-700 mb-6">Your payment has been processed successfully</p>

          <div className="bg-green-50 rounded-lg p-4 mb-6 space-y-3 text-left">
            <div>
              <p className="text-sm text-green-600 font-medium">Email</p>
              <p className="text-green-900 font-semibold">{data.email}</p>
            </div>
            <div>
              <p className="text-sm text-green-600 font-medium">Amount</p>
              <p className="text-green-900 font-semibold">₦{data.amount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-green-600 font-medium">Reference</p>
              <p className="text-green-900 font-semibold">{data.reference}</p>
            </div>
          </div>

          <Button
            onClick={onReset}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 h-10"
          >
            Make Another Payment
          </Button>
        </div>
      </Card>
    </main>
  )
}
