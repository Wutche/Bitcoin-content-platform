import { NextRequest, NextResponse } from 'next/server'
import { generateLightningInvoice } from '@/lib/lightning'
import { readFileSync } from 'fs'

// Load environment variables explicitly for x402 native module
if (process.env.LND_MACAROON_PATH && !process.env.LND_MACAROON) {
  try {
    const macaroonBytes = readFileSync(process.env.LND_MACAROON_PATH)
    process.env.LND_MACAROON = macaroonBytes.toString('hex')
    console.log('✅ Loaded macaroon from file:', process.env.LND_MACAROON_PATH)
  } catch (error) {
    console.error('❌ Failed to load macaroon:', error)
  }
}

/**
 * POST /api/payments/invoice
 * Generate a Lightning invoice using x402 SDK
 *
 * Request body:
 * {
 *   amount: number,        // Amount in sats
 *   description: string,   // Invoice description
 *   expiryMinutes?: number // Optional expiry (default 15)
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, description, expiryMinutes = 15 } = body

    // Validate input
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount. Must be a positive number.' },
        { status: 400 }
      )
    }

    if (!description || typeof description !== 'string') {
      return NextResponse.json(
        { error: 'Description is required.' },
        { status: 400 }
      )
    }

    // Set environment variables for x402 SDK (Rust native module)
    // These must be set BEFORE calling createInvoice
    if (process.env.LND_REST_URL) {
      process.env.LND_REST_URL = process.env.LND_REST_URL
    }
    if (process.env.LND_MACAROON) {
      process.env.LND_MACAROON = process.env.LND_MACAROON
    }
    if (process.env.LND_MACAROON_PATH) {
      process.env.LND_MACAROON_PATH = process.env.LND_MACAROON_PATH
    }

    console.log('🔧 LND Configuration:', {
      restUrl: process.env.LND_REST_URL,
      macaroonPath: process.env.LND_MACAROON_PATH,
      hasMacaroon: !!process.env.LND_MACAROON
    })

    // Generate invoice using x402 (server-side only)
    const invoice = generateLightningInvoice(amount, description, expiryMinutes)

    console.log('📄 Generated invoice:', {
      id: invoice.id,
      bolt11: invoice.paymentRequest?.substring(0, 50) + '...',
      hasBolt11: !!invoice.paymentRequest && invoice.paymentRequest.length > 50
    })

    // Return invoice details
    return NextResponse.json({
      success: true,
      invoice: {
        id: invoice.id,
        amount: invoice.satAmount,
        description: invoice.description,
        paymentHash: invoice.paymentHash,
        paymentRequest: invoice.paymentRequest,
        expiresAt: invoice.expiresAt.toISOString(),
        preimage: invoice.preimage,
        receiverPubkey: invoice.receiverPubkey,
      },
    })
  } catch (error) {
    console.error('❌ Error generating invoice:', error)
    return NextResponse.json(
      {
        error: 'Failed to generate invoice',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
