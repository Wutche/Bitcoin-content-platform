import { getReceiverPubkey, validatePaymentAmount } from './x402-config'

/**
 * X402 Invoice Response from native module
 */
interface X402Invoice {
  id: string
  memo: string
  amount_sats: number
  receiver_pubkey?: string
  preimage: string
  preimage_hash: string
  bolt11?: string
  expiry?: number
}

/**
 * X402 Payment Verification Response
 */
interface X402VerificationResponse {
  status: 'Ok' | 'InvalidSignature' | 'Underpaid' | 'Expired' | 'Error'
  code: number
  message: string
  txid?: string
}

/**
 * Lightning Payment Types and Interfaces
 */
export interface LightningInvoice {
  id: string
  satAmount: number
  description: string
  expiresAt: Date
  paid: boolean
  paymentHash: string
  paymentRequest: string // BOLT11 invoice string
  preimage?: string // X402 preimage for verification
  receiverPubkey?: string // Lightning node receiving the payment
}

export interface WalletState {
  balance: number
  address: string
  connected: boolean
  lastSync: Date
}

export interface Transaction {
  id: string
  type: 'payment' | 'refund' | 'tip'
  satAmount: number
  contentId: string
  contentTitle: string
  timestamp: Date
  status: 'pending' | 'confirmed' | 'failed'
}

/**
 * Generate Lightning Invoice using X402 SDK (Server-side only)
 * Creates a real Lightning invoice with preimage and optional BOLT11
 *
 * NOTE: This function uses a native Node module and can only run on the server.
 * For client-side usage, call the API route instead.
 */
export const generateLightningInvoice = (
  satAmount: number,
  contentTitle: string,
  expiryMinutes: number = 15
): LightningInvoice => {
  // Validate payment amount
  const validation = validatePaymentAmount(satAmount)
  if (!validation.valid) {
    throw new Error(validation.error || 'Invalid payment amount')
  }

  // Check if running in browser
  if (typeof window !== 'undefined') {
    throw new Error('x402 native module can only be used on the server. Use API route instead.')
  }

  try {
    // Import x402 native module (server-side only)
    const { createInvoice } = require('lightning-x402')

    // Get configured receiver pubkey (optional)
    const receiverPubkey = getReceiverPubkey()

    // Log environment setup
    console.log('🔧 Generating invoice with config:', {
      receiverPubkey: receiverPubkey?.substring(0, 10) + '...',
      hasLndUrl: !!process.env.LND_REST_URL,
      hasLndMacaroon: !!process.env.LND_MACAROON,
      hasLndMacaroonPath: !!process.env.LND_MACAROON_PATH,
      lndUrl: process.env.LND_REST_URL,
      macaroonPath: process.env.LND_MACAROON_PATH
    })

    // Create invoice using x402 SDK
    const memo = `Payment for: ${contentTitle}`
    const invoiceJSON = createInvoice(memo, satAmount, receiverPubkey)
    const x402Invoice: X402Invoice = JSON.parse(invoiceJSON)

    console.log('📄 X402 Invoice response:', {
      id: x402Invoice.id,
      amount: x402Invoice.amount_sats,
      hasBolt11: !!x402Invoice.bolt11,
      bolt11Length: x402Invoice.bolt11?.length || 0,
      bolt11Preview: x402Invoice.bolt11?.substring(0, 30) + '...'
    })

    // Convert x402 invoice to LightningInvoice format
    return {
      id: x402Invoice.id,
      satAmount: x402Invoice.amount_sats,
      description: x402Invoice.memo,
      expiresAt: new Date(Date.now() + expiryMinutes * 60 * 1000),
      paid: false,
      paymentHash: x402Invoice.preimage_hash,
      paymentRequest: x402Invoice.bolt11 || `lnbc${satAmount}n1p${x402Invoice.preimage_hash}`,
      preimage: x402Invoice.preimage,
      receiverPubkey: x402Invoice.receiver_pubkey,
    }
  } catch (error) {
    console.error('❌ Error generating x402 invoice:', error)
    throw new Error('Failed to generate Lightning invoice')
  }
}

/**
 * Process and verify Lightning payment using X402 SDK
 * Verifies payment amount against the invoice
 */
export const processLightningPayment = async (
  invoice: LightningInvoice,
  paidAmount: number,
  onStatusChange?: (status: 'pending' | 'confirmed' | 'failed') => void
): Promise<boolean> => {
  try {
    onStatusChange?.('pending')

    // Simulate payment processing delay (user scanning QR, paying, etc.)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Import x402 native module
    const { verifyPayment } = require('lightning-x402')

    // Create x402 invoice object for verification
    const x402InvoiceData = {
      id: invoice.id,
      memo: invoice.description,
      amount_sats: invoice.satAmount,
      receiver_pubkey: invoice.receiverPubkey,
      preimage: invoice.preimage,
      preimage_hash: invoice.paymentHash,
      bolt11: invoice.paymentRequest.startsWith('lnbc') ? invoice.paymentRequest : undefined,
    }

    // Verify payment using x402 SDK
    const verificationJSON = verifyPayment(JSON.stringify(x402InvoiceData), paidAmount)
    const verification: X402VerificationResponse = JSON.parse(verificationJSON)

    // Check verification status
    if (verification.status === 'Ok') {
      onStatusChange?.('confirmed')
      console.log('✅ Payment verified:', verification.message, 'TxID:', verification.txid)
      return true
    } else {
      onStatusChange?.('failed')
      console.error('❌ Payment verification failed:', verification.message)
      return false
    }
  } catch (error) {
    console.error('Payment processing error:', error)
    onStatusChange?.('failed')
    return false
  }
}

/**
 * Wallet management functions
 */
export const createWalletState = (balance: number = 0): WalletState => ({
  balance,
  address: `⚡${Math.random().toString(36).substring(2, 12)}@sats.pay`,
  connected: false,
  lastSync: new Date(),
})

export const updateWalletBalance = (
  wallet: WalletState,
  amount: number,
  operation: 'add' | 'subtract'
): WalletState => {
  const newBalance = operation === 'add' ? wallet.balance + amount : wallet.balance - amount

  return {
    ...wallet,
    balance: Math.max(0, newBalance),
    lastSync: new Date(),
  }
}

/**
 * Transaction history management
 */
export const createTransaction = (
  type: Transaction['type'],
  satAmount: number,
  contentId: string,
  contentTitle: string
): Transaction => ({
  id: Math.random().toString(36).substring(2, 11),
  type,
  satAmount,
  contentId,
  contentTitle,
  timestamp: new Date(),
  status: 'confirmed',
})

/**
 * Connect to Lightning wallet via LNURL
 * In production, this would:
 * 1. Generate QR code with LNURL
 * 2. Handle wallet redirect via deep link (lnbc://)
 * 3. Wait for callback from wallet
 */
export const initiateWalletConnection = async (
  onSuccess?: (address: string) => void,
  onError?: (error: string) => void
): Promise<void> => {
  try {
    // Simulate wallet connection
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Mock successful connection
    const mockAddress = `⚡satoshi${Math.random().toString(36).substring(2, 6)}@sats.pay`
    onSuccess?.(mockAddress)
  } catch (error) {
    onError?.(error instanceof Error ? error.message : 'Connection failed')
  }
}

/**
 * LNURL QR code generation helper
 * In production, use a library like qrcode.react
 */
export const generateLNURLQR = (invoiceId: string): string => {
  // Mock QR code data URL - in production use qrcode library
  return `data:image/svg+xml,%3Csvg width="200" height="200"%3E%3Crect fill="white" width="200" height="200"/%3E%3Ctext x="50" y="100" font-size="16" fill="black"%3E${invoiceId}%3C/text%3E%3C/svg%3E`
}

/**
 * Payment verification
 * In production, verify against Lightning Network node
 */
export const verifyPaymentStatus = async (
  paymentHash: string
): Promise<{ confirmed: boolean; timestamp?: Date }> => {
  // Simulate verification delay
  await new Promise(resolve => setTimeout(resolve, 500))

  // Mock verification - would query Lightning node in production
  return {
    confirmed: Math.random() > 0.1,
    timestamp: new Date(),
  }
}

/**
 * Calculate fees and convert between sats and fiat
 */
export const calculateLightningFee = (satAmount: number): number => {
  // Lightning typically charges 0.1% - 1% fees
  // This is a simplified mock
  const feePercentage = 0.001 // 0.1%
  return Math.ceil(satAmount * feePercentage)
}

export const satToDollar = (sats: number, rate: number = 0.00041): number => {
  // Mock exchange rate: 1 sat = $0.00041 (assuming 1 BTC = $41,000)
  return sats * rate
}
