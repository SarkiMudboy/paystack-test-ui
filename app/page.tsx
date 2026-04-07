'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import PaymentSuccess from '@/components/payment-success'
import PaymentFailed from '@/components/payment-failed'

type PaymentStatus = 'form' | 'success' | 'failed'

interface PaymentData {
  email: string
  amount: number
  reference: string
  currency: string
}

export default function Home() {
  const [status, setStatus] = useState<PaymentStatus>('form')
  const [loading, setLoading] = useState(false)
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null)
  const [formData, setFormData] = useState({
    email: '',
    amount: '',
    reference: '',
    currency: 'NGN',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCurrencyChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      currency: value,
    }))
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.email || !formData.amount || !formData.reference || !formData.currency) {
      alert('Please fill in all fields')
      return
    }

    const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_KEY

    if (!publicKey) {
      console.error('[v0] Paystack public key not configured')
      alert('Payment configuration error. Please contact support.')
      return
    }

    setLoading(true)

    try {
      const handler = (window as any).PaystackPop.setup({
        key: publicKey,
        email: formData.email,
        // amount: parseInt(formData.amount) * 100,
        amount: parseInt(formData.amount),
        ref: formData.reference,
        currency: formData.currency,
        channels: ['card'],
        onClose: () => {
          console.log('[v0] Payment window closed')
          setLoading(false)
        },
        onSuccess: (response: any) => {
          console.log('[v0] Payment successful:', response)
          setPaymentData({
            email: formData.email,
            amount: parseInt(formData.amount),
            reference: formData.reference,
            currency: formData.currency,
          })
          setStatus('success')
          setLoading(false)
        },
      })
      handler.openIframe()
    } catch (error) {
      console.error('[v0] Payment error:', error)
      setPaymentData({
        email: formData.email,
        amount: parseInt(formData.amount),
        reference: formData.reference,
        currency: formData.currency,
      })
      setStatus('failed')
      setLoading(false)
    }
  }

  const handleReset = () => {
    setStatus('form')
    setFormData({ email: '', amount: '', reference: '', currency: 'NGN' })
    setPaymentData(null)
  }

  if (status === 'success' && paymentData) {
    return <PaymentSuccess data={paymentData} onReset={handleReset} />
  }

  if (status === 'failed' && paymentData) {
    return <PaymentFailed data={paymentData} onReset={handleReset} />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Make Payment</h1>
          <p className="text-slate-600 mb-6">Fill in the details below to proceed with payment</p>

          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-slate-700 font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="example@email.com"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="currency" className="text-slate-700 font-medium">
                Currency
              </Label>
              <Select value={formData.currency} onValueChange={handleCurrencyChange}>
                <SelectTrigger className="w-full mt-2">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NGN">Naira (NGN)</SelectItem>
                  <SelectItem value="USD">Dollars (USD)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="amount" className="text-slate-700 font-medium">
                Amount {formData.currency === 'NGN' ? '(₦)' : '($)'}
              </Label>
              <Input
                id="amount"
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="1000"
                required
                min="1"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="reference" className="text-slate-700 font-medium">
                Reference
              </Label>
              <Input
                id="reference"
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleInputChange}
                placeholder="TRN-001"
                required
                className="mt-2"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 h-10"
            >
              {loading ? 'Processing...' : 'PAY'}
            </Button>
          </form>
        </div>
      </Card>
    </main>
  )
}
