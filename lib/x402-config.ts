/**
 * X402 Lightning Payment Configuration
 *
 * IMPORTANT: Configure your Lightning node receiver address here
 */

export const X402_CONFIG = {
  /**
   * Lightning Node Public Key (receiver address)
   *
   * This is the public key of your Lightning node that will receive payments.
   * Format: 66-character hex string (33 bytes)
   * Example: "03a1b2c3d4e5f6789abcdef0123456789abcdef0123456789abcdef012345678"
   *
   * How to get your pubkey:
   * - LND: `lncli getinfo` → look for "identity_pubkey"
   * - CLN: `lightning-cli getinfo` → look for "id"
   * - Polar: Check node details in UI
   *
   * ⚠️ SECURITY: Keep this safe but it's public information (not a private key)
   * ⚠️ TODO: Replace with your actual Lightning node public key
   */
  RECEIVER_PUBKEY: process.env.NEXT_PUBLIC_LN_RECEIVER_PUBKEY || '',

  /**
   * Invoice expiry time in seconds
   * Default: 3600 (1 hour)
   */
  INVOICE_EXPIRY: 3600,

  /**
   * Minimum payment amount in sats
   */
  MIN_PAYMENT_SATS: 1,

  /**
   * Maximum payment amount in sats
   * Default: 100,000 sats (~$30 at current rates)
   */
  MAX_PAYMENT_SATS: 100000,

  /**
   * Enable LND integration for real BOLT11 invoices
   * Set to true if you have LND_REST_URL configured
   */
  ENABLE_LND: false,
} as const;

/**
 * Type guard to check if receiver pubkey is configured
 */
export function isReceiverConfigured(): boolean {
  return X402_CONFIG.RECEIVER_PUBKEY.length === 66;
}

/**
 * Get receiver pubkey with validation
 */
export function getReceiverPubkey(): string | undefined {
  const pubkey = X402_CONFIG.RECEIVER_PUBKEY;

  // Validate format: 66 hex characters
  if (pubkey && /^[0-9a-fA-F]{66}$/.test(pubkey)) {
    return pubkey;
  }

  console.warn('⚠️ Lightning receiver pubkey not configured or invalid. Set NEXT_PUBLIC_LN_RECEIVER_PUBKEY in .env');
  return undefined;
}

/**
 * Validate payment amount
 */
export function validatePaymentAmount(sats: number): { valid: boolean; error?: string } {
  if (sats < X402_CONFIG.MIN_PAYMENT_SATS) {
    return {
      valid: false,
      error: `Minimum payment is ${X402_CONFIG.MIN_PAYMENT_SATS} sats`,
    };
  }

  if (sats > X402_CONFIG.MAX_PAYMENT_SATS) {
    return {
      valid: false,
      error: `Maximum payment is ${X402_CONFIG.MAX_PAYMENT_SATS} sats`,
    };
  }

  return { valid: true };
}
