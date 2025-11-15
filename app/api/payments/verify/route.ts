import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/payments/verify
 * Verify a Lightning payment using x402 SDK
 *
 * Request body:
 * {
 *   invoice: {
 *     id: string,
 *     amount: number,
 *     description: string,
 *     paymentHash: string,
 *     paymentRequest: string,
 *     preimage?: string,
 *     receiverPubkey?: string
 *   },
 *   paidAmount: number
 * }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { invoice, paidAmount } = body

    // Validate input
    if (!invoice || !invoice.id || !invoice.amount) {
      return NextResponse.json(
        { error: 'Invalid invoice data.' },
        { status: 400 }
      )
    }

    if (typeof paidAmount !== 'number' || paidAmount <= 0) {
      return NextResponse.json(
        { error: 'Invalid paid amount.' },
        { status: 400 }
      )
    }

    // Import x402 verifyPayment (server-side only)
    const { verifyPayment } = require('lightning-x402')

    // Create x402 invoice object for verification
    const x402InvoiceData = {
      id: invoice.id,
      memo: invoice.description,
      amount_sats: invoice.amount,
      receiver_pubkey: invoice.receiverPubkey,
      preimage: invoice.preimage,
      preimage_hash: invoice.paymentHash,
      bolt11: invoice.paymentRequest?.startsWith('lnbc') ? invoice.paymentRequest : undefined,
    }

    // Verify payment using x402 SDK
    const verificationJSON = verifyPayment(JSON.stringify(x402InvoiceData), paidAmount)
    const verification = JSON.parse(verificationJSON)

    // Return verification result
    return NextResponse.json({
      success: verification.status === 'Ok',
      verification: {
        status: verification.status,
        code: verification.code,
        message: verification.message,
        txid: verification.txid,
      },
    })
  } catch (error) {
    console.error('Error verifying payment:', error)
    return NextResponse.json(
      {
        error: 'Failed to verify payment',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
