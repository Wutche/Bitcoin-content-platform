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
 * Mock Lightning Address Format
 * In production, this would integrate with LNURL or Lightning Address protocol
 */
export const generateLightningInvoice = (
  satAmount: number,
  contentTitle: string,
  expiryMinutes: number = 15
): LightningInvoice => {
  const id = Math.random().toString(36).substring(2, 11)
  const paymentHash = Math.random().toString(16).substring(2, 66)

  return {
    id,
    satAmount,
    description: `Payment for: ${contentTitle}`,
    expiresAt: new Date(Date.now() + expiryMinutes * 60 * 1000),
    paid: false,
    paymentHash,
    // Mock BOLT11 invoice format (lnbc<amount>)
    paymentRequest: `lnbc${satAmount}n1p${paymentHash}`,
  }
}

/**
 * Simulate Lightning payment processing
 * In production, this would:
 * 1. Create LNURL payment request
 * 2. Poll for payment status
 * 3. Verify payment on blockchain
 */
export const processLightningPayment = async (
  invoice: LightningInvoice,
  onStatusChange?: (status: 'pending' | 'confirmed' | 'failed') => void
): Promise<boolean> => {
  try {
    onStatusChange?.('pending')

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // In production, check payment status via Lightning Network
    // For now, simulate successful payment (90% success rate)
    const success = Math.random() > 0.1

    if (success) {
      onStatusChange?.('confirmed')
      return true
    } else {
      onStatusChange?.('failed')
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
