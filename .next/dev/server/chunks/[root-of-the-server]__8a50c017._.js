module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/x402-config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * X402 Lightning Payment Configuration
 *
 * IMPORTANT: Configure your Lightning node receiver address here
 */ __turbopack_context__.s([
    "X402_CONFIG",
    ()=>X402_CONFIG,
    "getReceiverPubkey",
    ()=>getReceiverPubkey,
    "isReceiverConfigured",
    ()=>isReceiverConfigured,
    "validatePaymentAmount",
    ()=>validatePaymentAmount
]);
const X402_CONFIG = {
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
   */ RECEIVER_PUBKEY: ("TURBOPACK compile-time value", "034d1dad16c15b3935094d4e5926ad28fe6faa4d2d3aab0a5d6457168ca91b537f") || '',
    /**
   * Invoice expiry time in seconds
   * Default: 3600 (1 hour)
   */ INVOICE_EXPIRY: 3600,
    /**
   * Minimum payment amount in sats
   */ MIN_PAYMENT_SATS: 1,
    /**
   * Maximum payment amount in sats
   * Default: 100,000 sats (~$30 at current rates)
   */ MAX_PAYMENT_SATS: 100000,
    /**
   * Enable LND integration for real BOLT11 invoices
   * Set to true if you have LND_REST_URL configured
   */ ENABLE_LND: false
};
function isReceiverConfigured() {
    return X402_CONFIG.RECEIVER_PUBKEY.length === 66;
}
function getReceiverPubkey() {
    const pubkey = X402_CONFIG.RECEIVER_PUBKEY;
    // Validate format: 66 hex characters
    if (pubkey && /^[0-9a-fA-F]{66}$/.test(pubkey)) {
        return pubkey;
    }
    console.warn('⚠️ Lightning receiver pubkey not configured or invalid. Set NEXT_PUBLIC_LN_RECEIVER_PUBKEY in .env');
    return undefined;
}
function validatePaymentAmount(sats) {
    if (sats < X402_CONFIG.MIN_PAYMENT_SATS) {
        return {
            valid: false,
            error: `Minimum payment is ${X402_CONFIG.MIN_PAYMENT_SATS} sats`
        };
    }
    if (sats > X402_CONFIG.MAX_PAYMENT_SATS) {
        return {
            valid: false,
            error: `Maximum payment is ${X402_CONFIG.MAX_PAYMENT_SATS} sats`
        };
    }
    return {
        valid: true
    };
}
}),
"[externals]/lightning-x402 [external] (lightning-x402, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("lightning-x402", () => require("lightning-x402"));

module.exports = mod;
}),
"[project]/lib/lightning.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateLightningFee",
    ()=>calculateLightningFee,
    "createTransaction",
    ()=>createTransaction,
    "createWalletState",
    ()=>createWalletState,
    "generateLNURLQR",
    ()=>generateLNURLQR,
    "generateLightningInvoice",
    ()=>generateLightningInvoice,
    "initiateWalletConnection",
    ()=>initiateWalletConnection,
    "processLightningPayment",
    ()=>processLightningPayment,
    "satToDollar",
    ()=>satToDollar,
    "updateWalletBalance",
    ()=>updateWalletBalance,
    "verifyPaymentStatus",
    ()=>verifyPaymentStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$x402$2d$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/x402-config.ts [app-route] (ecmascript)");
;
const generateLightningInvoice = (satAmount, contentTitle, expiryMinutes = 15)=>{
    // Validate payment amount
    const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$x402$2d$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validatePaymentAmount"])(satAmount);
    if (!validation.valid) {
        throw new Error(validation.error || 'Invalid payment amount');
    }
    // Check if running in browser
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        // Import x402 native module (server-side only)
        const { createInvoice } = __turbopack_context__.r("[externals]/lightning-x402 [external] (lightning-x402, cjs)");
        // Get configured receiver pubkey (optional)
        const receiverPubkey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$x402$2d$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getReceiverPubkey"])();
        // Log environment setup
        console.log('🔧 Generating invoice with config:', {
            receiverPubkey: receiverPubkey?.substring(0, 10) + '...',
            hasLndUrl: !!process.env.LND_REST_URL,
            hasLndMacaroon: !!process.env.LND_MACAROON,
            hasLndMacaroonPath: !!process.env.LND_MACAROON_PATH,
            lndUrl: process.env.LND_REST_URL,
            macaroonPath: process.env.LND_MACAROON_PATH
        });
        // Create invoice using x402 SDK
        const memo = `Payment for: ${contentTitle}`;
        const invoiceJSON = createInvoice(memo, satAmount, receiverPubkey);
        const x402Invoice = JSON.parse(invoiceJSON);
        console.log('📄 X402 Invoice response:', {
            id: x402Invoice.id,
            amount: x402Invoice.amount_sats,
            hasBolt11: !!x402Invoice.bolt11,
            bolt11Length: x402Invoice.bolt11?.length || 0,
            bolt11Preview: x402Invoice.bolt11?.substring(0, 30) + '...'
        });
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
            receiverPubkey: x402Invoice.receiver_pubkey
        };
    } catch (error) {
        console.error('❌ Error generating x402 invoice:', error);
        throw new Error('Failed to generate Lightning invoice');
    }
};
const processLightningPayment = async (invoice, paidAmount, onStatusChange)=>{
    try {
        onStatusChange?.('pending');
        // Simulate payment processing delay (user scanning QR, paying, etc.)
        await new Promise((resolve)=>setTimeout(resolve, 2000));
        // Import x402 native module
        const { verifyPayment } = __turbopack_context__.r("[externals]/lightning-x402 [external] (lightning-x402, cjs)");
        // Create x402 invoice object for verification
        const x402InvoiceData = {
            id: invoice.id,
            memo: invoice.description,
            amount_sats: invoice.satAmount,
            receiver_pubkey: invoice.receiverPubkey,
            preimage: invoice.preimage,
            preimage_hash: invoice.paymentHash,
            bolt11: invoice.paymentRequest.startsWith('lnbc') ? invoice.paymentRequest : undefined
        };
        // Verify payment using x402 SDK
        const verificationJSON = verifyPayment(JSON.stringify(x402InvoiceData), paidAmount);
        const verification = JSON.parse(verificationJSON);
        // Check verification status
        if (verification.status === 'Ok') {
            onStatusChange?.('confirmed');
            console.log('✅ Payment verified:', verification.message, 'TxID:', verification.txid);
            return true;
        } else {
            onStatusChange?.('failed');
            console.error('❌ Payment verification failed:', verification.message);
            return false;
        }
    } catch (error) {
        console.error('Payment processing error:', error);
        onStatusChange?.('failed');
        return false;
    }
};
const createWalletState = (balance = 0)=>({
        balance,
        address: `⚡${Math.random().toString(36).substring(2, 12)}@sats.pay`,
        connected: false,
        lastSync: new Date()
    });
const updateWalletBalance = (wallet, amount, operation)=>{
    const newBalance = operation === 'add' ? wallet.balance + amount : wallet.balance - amount;
    return {
        ...wallet,
        balance: Math.max(0, newBalance),
        lastSync: new Date()
    };
};
const createTransaction = (type, satAmount, contentId, contentTitle)=>({
        id: Math.random().toString(36).substring(2, 11),
        type,
        satAmount,
        contentId,
        contentTitle,
        timestamp: new Date(),
        status: 'confirmed'
    });
const initiateWalletConnection = async (onSuccess, onError)=>{
    try {
        // Simulate wallet connection
        await new Promise((resolve)=>setTimeout(resolve, 1500));
        // Mock successful connection
        const mockAddress = `⚡satoshi${Math.random().toString(36).substring(2, 6)}@sats.pay`;
        onSuccess?.(mockAddress);
    } catch (error) {
        onError?.(error instanceof Error ? error.message : 'Connection failed');
    }
};
const generateLNURLQR = (invoiceId)=>{
    // Mock QR code data URL - in production use qrcode library
    return `data:image/svg+xml,%3Csvg width="200" height="200"%3E%3Crect fill="white" width="200" height="200"/%3E%3Ctext x="50" y="100" font-size="16" fill="black"%3E${invoiceId}%3C/text%3E%3C/svg%3E`;
};
const verifyPaymentStatus = async (paymentHash)=>{
    // Simulate verification delay
    await new Promise((resolve)=>setTimeout(resolve, 500));
    // Mock verification - would query Lightning node in production
    return {
        confirmed: Math.random() > 0.1,
        timestamp: new Date()
    };
};
const calculateLightningFee = (satAmount)=>{
    // Lightning typically charges 0.1% - 1% fees
    // This is a simplified mock
    const feePercentage = 0.001 // 0.1%
    ;
    return Math.ceil(satAmount * feePercentage);
};
const satToDollar = (sats, rate = 0.00041)=>{
    // Mock exchange rate: 1 sat = $0.00041 (assuming 1 BTC = $41,000)
    return sats * rate;
};
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[project]/app/api/payments/invoice/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lightning$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/lightning.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
;
;
;
// Load environment variables explicitly for x402 native module
if (process.env.LND_MACAROON_PATH && !process.env.LND_MACAROON) {
    try {
        const macaroonBytes = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["readFileSync"])(process.env.LND_MACAROON_PATH);
        process.env.LND_MACAROON = macaroonBytes.toString('hex');
        console.log('✅ Loaded macaroon from file:', process.env.LND_MACAROON_PATH);
    } catch (error) {
        console.error('❌ Failed to load macaroon:', error);
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { amount, description, expiryMinutes = 15 } = body;
        // Validate input
        if (!amount || typeof amount !== 'number' || amount <= 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid amount. Must be a positive number.'
            }, {
                status: 400
            });
        }
        if (!description || typeof description !== 'string') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Description is required.'
            }, {
                status: 400
            });
        }
        // Set environment variables for x402 SDK (Rust native module)
        // These must be set BEFORE calling createInvoice
        if (process.env.LND_REST_URL) {
            process.env.LND_REST_URL = process.env.LND_REST_URL;
        }
        if (process.env.LND_MACAROON) {
            process.env.LND_MACAROON = process.env.LND_MACAROON;
        }
        if (process.env.LND_MACAROON_PATH) {
            process.env.LND_MACAROON_PATH = process.env.LND_MACAROON_PATH;
        }
        console.log('🔧 LND Configuration:', {
            restUrl: process.env.LND_REST_URL,
            macaroonPath: process.env.LND_MACAROON_PATH,
            hasMacaroon: !!process.env.LND_MACAROON
        });
        // Generate invoice using x402 (server-side only)
        const invoice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lightning$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateLightningInvoice"])(amount, description, expiryMinutes);
        console.log('📄 Generated invoice:', {
            id: invoice.id,
            bolt11: invoice.paymentRequest?.substring(0, 50) + '...',
            hasBolt11: !!invoice.paymentRequest && invoice.paymentRequest.length > 50
        });
        // Return invoice details
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            invoice: {
                id: invoice.id,
                amount: invoice.satAmount,
                description: invoice.description,
                paymentHash: invoice.paymentHash,
                paymentRequest: invoice.paymentRequest,
                expiresAt: invoice.expiresAt.toISOString(),
                preimage: invoice.preimage,
                receiverPubkey: invoice.receiverPubkey
            }
        });
    } catch (error) {
        console.error('❌ Error generating invoice:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to generate invoice',
            details: error instanceof Error ? error.message : 'Unknown error'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8a50c017._.js.map