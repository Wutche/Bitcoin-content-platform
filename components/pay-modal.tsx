'use client'

import { useState } from 'react'
import { X, Zap, Copy, Check } from 'lucide-react'

interface InvoiceData {
  id: string
  amount: number
  description: string
  paymentHash: string
  paymentRequest: string
  expiresAt: string
  preimage?: string
  receiverPubkey?: string
}

interface VerificationData {
  status: string
  code: number
  message: string
  txid?: string
}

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
  const [invoice, setInvoice] = useState<InvoiceData | null>(null)
  const [verification, setVerification] = useState<VerificationData | null>(null)
  const [copiedBolt11, setCopiedBolt11] = useState(false)

  if (!isOpen) return null

  const handleGenerateInvoice = async () => {
    setIsProcessing(true)
    setPaymentStatus('pending')

    try {
      // Generate x402 Lightning invoice via API
      const invoiceResponse = await fetch('/api/payments/invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: price,
          description: contentTitle,
          expiryMinutes: 15,
        }),
      })

      if (!invoiceResponse.ok) {
        const error = await invoiceResponse.json()
        throw new Error(error.error || 'Failed to generate invoice')
      }

      const { invoice: invoiceData } = await invoiceResponse.json()
      setInvoice(invoiceData)

      console.log('📄 X402 Invoice generated:', invoiceData)

      setIsProcessing(false)
      // Now waiting for user to pay manually with Alice wallet
    } catch (error) {
      console.error('Invoice generation error:', error)
      setPaymentStatus('failed')
      setIsProcessing(false)
    }
  }

  const handleVerifyPayment = async () => {
    if (!invoice) return

    setIsProcessing(true)

    try {
      // Verify payment via API
      const verifyResponse = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoice: invoice,
          paidAmount: price,
        }),
      })

      if (!verifyResponse.ok) {
        const error = await verifyResponse.json()
        throw new Error(error.error || 'Failed to verify payment')
      }

      const { success, verification: verifyData } = await verifyResponse.json()
      setVerification(verifyData)

      console.log('✅ Payment verification:', verifyData)

      setIsProcessing(false)

      if (success) {
        setPaymentStatus('confirmed')
        setTimeout(() => {
          onConfirm()
          setPaymentStatus('idle')
          setInvoice(null)
          setVerification(null)
        }, 3000)
      } else {
        setPaymentStatus('failed')
      }
    } catch (error) {
      console.error('Payment verification error:', error)
      setPaymentStatus('failed')
      setIsProcessing(false)
    }
  }

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedBolt11(true)
    setTimeout(() => setCopiedBolt11(false), 2000)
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
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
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

          {!invoice && paymentStatus === 'idle' && (
            <div className="bg-muted p-3 text-xs border-2 border-foreground">
              <p>
                <strong>TAP GENERATE INVOICE</strong> to create a Lightning invoice with BOLT11 address.
              </p>
            </div>
          )}

          {invoice && !verification && (
            <>
              <div className="bg-accent/10 p-4 border-2 border-accent">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs uppercase tracking-tight font-bold">
                    ⚡ BOLT11 Invoice
                  </p>
                  <button
                    onClick={() => copyToClipboard(invoice.paymentRequest)}
                    className="flex items-center gap-1 px-2 py-1 text-xs font-bold border border-foreground hover:bg-secondary"
                  >
                    {copiedBolt11 ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedBolt11 ? 'COPIED' : 'COPY'}
                  </button>
                </div>
                <div className="bg-background p-2 border border-foreground font-mono text-xs break-all">
                  {invoice.paymentRequest}
                </div>
              </div>

              <div className="bg-secondary p-4 border-2 border-foreground">
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-3">
                  📄 Invoice Data (JSON)
                </p>
                <pre className="bg-background p-3 border border-foreground text-xs overflow-x-auto">
                  {JSON.stringify({
                    id: invoice.id,
                    amount_sats: invoice.amount,
                    description: invoice.description,
                    payment_hash: invoice.paymentHash,
                    bolt11: invoice.paymentRequest,
                    receiver_pubkey: invoice.receiverPubkey || 'Not configured',
                    expires_at: invoice.expiresAt,
                    preimage: invoice.preimage
                  }, null, 2)}
                </pre>
              </div>

              <div className="bg-muted p-3 text-xs border-2 border-foreground">
                <p>
                  <strong>📱 PAY WITH ALICE WALLET:</strong><br/>
                  Copy the BOLT11 invoice above and pay it from your Alice node in Polar.
                  After payment is sent, click "VERIFY PAYMENT" below.
                </p>
              </div>
            </>
          )}

          {paymentStatus === 'confirmed' && verification && (
            <>
              <div className="bg-accent/10 p-4 border-2 border-accent">
                <p className="text-center font-bold text-accent text-lg mb-3">
                  ✓ PAYMENT CONFIRMED
                </p>
                <div className="bg-background p-3 border border-accent">
                  <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">
                    Verification Details
                  </p>
                  <pre className="text-xs overflow-x-auto">
                    {JSON.stringify({
                      status: verification.status,
                      code: verification.code,
                      message: verification.message,
                      transaction_id: verification.txid
                    }, null, 2)}
                  </pre>
                </div>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                Content will unlock in 3 seconds...
              </div>
            </>
          )}

          {paymentStatus === 'failed' && (
            <div className="bg-destructive/10 p-3 text-xs border-2 border-destructive text-center font-bold text-destructive">
              ✗ PAYMENT VERIFICATION FAILED - TRY AGAIN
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

          {!invoice && (
            <button
              onClick={handleGenerateInvoice}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 font-bold border-2 border-accent-foreground bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              {isProcessing ? 'GENERATING...' : 'GENERATE INVOICE'}
            </button>
          )}

          {invoice && !verification && (
            <button
              onClick={handleVerifyPayment}
              disabled={isProcessing || paymentStatus === 'confirmed'}
              className="flex-1 px-4 py-3 font-bold border-2 border-accent-foreground bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              {isProcessing ? 'VERIFYING...' : 'VERIFY PAYMENT'}
            </button>
          )}

          {paymentStatus === 'confirmed' && (
            <button
              disabled
              className="flex-1 px-4 py-3 font-bold border-2 border-accent bg-accent/50 text-accent-foreground opacity-50"
            >
              ✓ UNLOCKED
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
