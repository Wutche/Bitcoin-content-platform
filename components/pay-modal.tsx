'use client'

import { useState } from 'react'
import { X, Zap } from 'lucide-react'
import { processLightningPayment, generateLightningInvoice } from '@/lib/lightning'

interface PayModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  price: number
  contentTitle: string
}

export function PayModal({
  isOpen,
  onClose,
  onConfirm,
  price,
  contentTitle,
}: PayModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>(
    'idle'
  )

  if (!isOpen) return null

  const handlePay = async () => {
    setIsProcessing(true)
    const invoice = generateLightningInvoice(price, contentTitle)

    const success = await processLightningPayment(invoice, (status) => {
      setPaymentStatus(status)
    })

    setIsProcessing(false)

    if (success) {
      setTimeout(() => {
        onConfirm()
        setPaymentStatus('idle')
      }, 1000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="brutalist-card w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-foreground">
          <h2 className="text-xl font-black">UNLOCK CONTENT</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-secondary transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">
              Content
            </p>
            <p className="font-bold text-lg line-clamp-2">{contentTitle}</p>
          </div>

          <div className="bg-secondary p-4 border-2 border-foreground">
            <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">
              Price
            </p>
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 fill-accent text-accent" />
              <span className="text-3xl font-black">{price}</span>
              <span className="text-lg font-bold">SAT</span>
            </div>
          </div>

          {paymentStatus === 'idle' && (
            <div className="bg-muted p-3 text-xs border-2 border-foreground">
              <p>
                <strong>TAP PAY NOW</strong> to generate a Lightning invoice and complete payment instantly.
              </p>
            </div>
          )}

          {paymentStatus === 'pending' && (
            <div className="bg-secondary p-3 text-xs border-2 border-foreground text-center">
              <div className="inline-flex items-center gap-2 font-bold text-accent mb-1">
                <Zap className="w-4 h-4 animate-bounce fill-current" />
                PROCESSING PAYMENT
              </div>
              <p>Confirm in your Lightning wallet...</p>
            </div>
          )}

          {paymentStatus === 'confirmed' && (
            <div className="bg-accent/10 p-3 text-xs border-2 border-accent text-center font-bold text-accent">
              ✓ PAYMENT CONFIRMED
            </div>
          )}

          {paymentStatus === 'failed' && (
            <div className="bg-destructive/10 p-3 text-xs border-2 border-destructive text-center font-bold text-destructive">
              ✗ PAYMENT FAILED - TRY AGAIN
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t-2 border-foreground">
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="flex-1 px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary disabled:opacity-50"
          >
            CANCEL
          </button>
          <button
            onClick={handlePay}
            disabled={isProcessing || paymentStatus === 'confirmed'}
            className="flex-1 px-4 py-3 font-bold border-2 border-accent-foreground bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" />
            {isProcessing ? 'PROCESSING...' : paymentStatus === 'confirmed' ? 'UNLOCKED' : 'PAY NOW'}
          </button>
        </div>
      </div>
    </div>
  )
}
