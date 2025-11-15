'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Zap, Share2, Lock } from 'lucide-react'
import Link from 'next/link'
import { WalletPanel } from '@/components/wallet-panel'

interface ArticlePageProps {
  params: Promise<{
    id: string
  }>
  searchParams: Promise<{
    unlocked?: string
  }>
}

const articleData: Record<string, any> = {
  '1': {
    title: 'Understanding Bitcoin Micropayments: The Future of Content Monetization',
    author: 'Satoshi',
    date: '2025-01-15',
    price: 2,
    category: 'Technology',
    locked: true,
    content: `
# The Lightning Network Revolution

Bitcoin has long promised peer-to-peer transactions without intermediaries. However, the original protocol had limitations when it came to small payments. Enter the Lightning Network.

## What Makes Micropayments Possible?

The Lightning Network operates as a second layer on top of Bitcoin, enabling instant payments with minimal fees. This breakthrough allows creators to monetize content at granular levels—from 1 sat per view to 100 sats for premium articles.

### Key Benefits

1. **Instant Settlement**: Payments confirm in milliseconds
2. **Negligible Fees**: Fractions of a cent per transaction
3. **Privacy**: Direct peer-to-peer transactions
4. **Scalability**: Handle millions of transactions per second

## The Creator Economy Reimagined

Before micropayments, content monetization relied on advertising, subscriptions, or paywalls. Each model had compromises. Ads interrupted users and tracked behavior. Subscriptions forced bundling. Paywalls created friction.

With sats micropayments, creators can price content at its true value. A meme might cost 1 sat. A comprehensive guide costs 5 sats. An exclusive interview costs 10 sats. Users pay only for what they consume.

## Why This Matters

The traditional advertising-based content economy has failed creators and users alike. Platforms extract value while feeding users low-quality content optimized for engagement metrics rather than substance.

A sats-based economy aligns incentives. Users vote with their money. Creators earn directly from fans. No middleman. No tracking. No compromise.

## Getting Started

To participate in this economy, you need:

1. A Lightning-enabled Bitcoin wallet (Phoenix, Breez, BlueWallet)
2. A small amount of Bitcoin to convert to sats
3. Access to content creators accepting Lightning payments

The transition begins now. Small. Frictionless. Revolutionary.

---

*This article costs 2 sats because it took significant research and writing. Your payment goes directly to the author.*
    `,
    walletBalance: 85,
    spentToday: 21,
  },
  '2': {
    title: 'X402 Protocol: HTTP 402 Payment Required for the Bitcoin Age',
    author: 'blockchainjosh',
    date: '2025-01-14',
    price: 2,
    category: 'Development',
    locked: true,
    content: `
# X402: Bringing Payments to HTTP

The HTTP 402 status code has existed since 1999, reserved for "Payment Required." For over two decades, it remained unused—until now.

## What is X402?

X402 is an open protocol that brings Lightning Network payments to HTTP. It enables any web service to charge for API access, content delivery, or resource usage using Bitcoin micropayments.

### How It Works

1. **Client requests protected resource**
   - GET /api/premium-data

2. **Server responds with 402 Payment Required**
   - Includes Lightning invoice (BOLT11)
   - Payment amount and description

3. **Client pays Lightning invoice**
   - Instant settlement via Lightning Network

4. **Server verifies payment**
   - Checks payment hash matches
   - Returns requested resource

## Real-World Applications

### Content Platforms
Pay-per-article, per-image, per-video. No subscriptions. No ads.

### APIs
Charge per request. 1 sat for geocoding. 10 sats for AI inference.

### Compute Resources
Pay for CPU time, storage, bandwidth by the satoshi.

### Gaming
In-game purchases without credit cards. Instant, global, permissionless.

## Why X402 Matters

Traditional payment systems require:
- Account creation
- Credit card processing (3% fees)
- Monthly billing cycles
- Geographic restrictions

X402 requires:
- Lightning wallet
- Bitcoin (satoshis)
- Internet connection

That's it. No KYC. No intermediaries. No monthly fees.

## Implementation

The x402 SDK makes integration trivial:

\`\`\`javascript
import { createInvoice, verifyPayment } from 'lightning-x402'

// Generate invoice
const invoice = createInvoice('API access', 10, receiverPubkey)

// Client pays via Lightning wallet

// Verify payment
const result = verifyPayment(invoice, paidAmount)
if (result.status === 'Ok') {
  // Grant access
}
\`\`\`

## The Future

X402 enables a new model: pay-per-use for everything. No more forced subscriptions to services you rarely use. No more ads tracking your every move.

Just direct value exchange. Frictionless. Instant. Fair.

---

*This content platform you're using? Built on x402. The payment you just made? Real Lightning Network transaction.*
    `,
    walletBalance: 85,
    spentToday: 21,
  },
  '3': {
    title: 'Building on Bitcoin: A Developer\'s Guide to Lightning Integration',
    author: 'Alice_Dev',
    date: '2025-01-13',
    price: 2,
    category: 'Tutorial',
    locked: true,
    content: `
# Lightning Integration for Developers

Want to add Bitcoin payments to your app? Lightning Network makes it simple, fast, and cheap.

## Prerequisites

Before integrating Lightning:
- Basic understanding of Bitcoin
- Node.js or Python environment
- Access to a Lightning node (Polar for testing)

## Setup: Polar Development Network

Polar creates a local Lightning network for testing:

1. Install Polar Desktop
2. Create new network with Alice & Bob nodes
3. Open channels between nodes
4. Fund channels with regtest Bitcoin

Now you have a complete Lightning Network running locally!

## Integration Steps

### 1. Install x402 SDK

\`\`\`bash
npm install lightning-x402
\`\`\`

### 2. Generate Invoices

\`\`\`javascript
import { createInvoice } from 'lightning-x402'

const invoice = createInvoice(
  'Article purchase',    // Description
  2,                     // Amount in sats
  bobPubkey             // Receiver node
)

// Returns: BOLT11 invoice string
console.log(invoice.bolt11)
// lnbcrt20n1p...
\`\`\`

### 3. Display to User

Show the BOLT11 invoice as:
- QR code (for mobile wallets)
- Copy-able text (for desktop)
- WebLN button (for browser wallets)

### 4. Verify Payment

\`\`\`javascript
import { verifyPayment } from 'lightning-x402'

const result = verifyPayment(invoice, paidAmount)

if (result.status === 'Ok') {
  console.log('Payment confirmed!', result.txid)
  // Unlock content
}
\`\`\`

## Production Deployment

For production, you need:

1. **Lightning Node**: LND or Core Lightning
2. **Node Management**: Ride The Lightning, ThunderHub
3. **Channel Liquidity**: Inbound + outbound capacity
4. **Backup Strategy**: Channel state backups
5. **Monitoring**: Payment success rates, routing fees

## Best Practices

### Invoice Expiry
Set reasonable expiry (15-60 minutes):
\`\`\`javascript
createInvoice(memo, amount, receiver, { expiry: 900 })
\`\`\`

### Error Handling
Always handle payment failures gracefully:
\`\`\`javascript
try {
  const result = await verifyPayment(invoice, amount)
  if (result.status !== 'Ok') {
    // Show error to user
    // Offer retry
  }
} catch (error) {
  // Log error
  // Notify support
}
\`\`\`

### Amount Validation
Check minimum/maximum amounts:
\`\`\`javascript
const MIN_SATS = 1
const MAX_SATS = 100000

if (amount < MIN_SATS || amount > MAX_SATS) {
  throw new Error('Invalid amount')
}
\`\`\`

## Testing Checklist

- [ ] Invoice generation works
- [ ] Payment verification works
- [ ] Expired invoices rejected
- [ ] Underpayments rejected
- [ ] Overpayments accepted
- [ ] Failed payments handled
- [ ] Receipt storage works
- [ ] User can retry payment

## Common Issues

**Invoice too short?**
- LND not configured
- Check REST URL and macaroon
- Verify node is running

**Payment not confirming?**
- Check channel liquidity
- Verify routing path exists
- Inspect node logs

**Verification fails?**
- Amount mismatch
- Invoice expired
- Payment hash wrong

## Resources

- LND Documentation: lightning.engineering
- x402 SDK: github.com/blockchainjosh/x402-sdk
- Polar: lightningpolar.com
- This platform's source: Built with x402!

---

*You're reading this because you paid 2 sats via Lightning. That's the future of content.*
    `,
    walletBalance: 85,
    spentToday: 21,
  },
  '5': {
    title: 'DeFi Explained: Decentralized Finance on Bitcoin',
    author: 'Bob_Finance',
    date: '2025-01-12',
    price: 2,
    category: 'Finance',
    locked: true,
    content: `
# DeFi on Bitcoin: Beyond Lightning

While Ethereum dominated the DeFi narrative, Bitcoin is building its own decentralized finance ecosystem—with real value backing.

## What is Bitcoin DeFi?

Bitcoin DeFi leverages Bitcoin's security and Lightning's speed to create financial applications without intermediaries.

### Core Primitives
1. **Lightning Channels** - Instant, low-fee payments
2. **Atomic Swaps** - Trustless cross-chain trades
3. **Time-locked Contracts** - Conditional payments
4. **Multi-sig Wallets** - Shared custody

## Real Bitcoin DeFi Applications

**Lending & Borrowing**: Collateralized BTC loans, Lightning liquidity provision

**Decentralized Exchanges**: Lightning swaps, submarine swaps, cross-chain atomic swaps

**Yield Generation**: Lightning routing fees (1-5% APY), channel liquidity fees

## Why Bitcoin DeFi is Different

Ethereum DeFi has high fees ($50+ per transaction) and centralized stablecoins. Bitcoin DeFi has minimal fees (< 1 sat) with real Bitcoin backing.

## The Future

RGB protocol enables tokens on Bitcoin L2. Taproot Assets brings stablecoins to Lightning. Soon: Trade BTC/USD on Lightning while staying in self-custody.

Traditional finance excludes billions. Bitcoin DeFi includes everyone with internet. No banks. No credit checks. No permission.

---

*Bitcoin DeFi explained. Paid with Lightning sats. That's the future.*
    `,
    walletBalance: 85,
    spentToday: 21,
  },
}

export default async function ArticlePage({ params, searchParams }: ArticlePageProps) {
  const { id } = await params
  const { unlocked } = await searchParams

  const article = articleData[id as keyof typeof articleData]

  // Client component wrapper to handle state
  return <ArticleContent article={article} id={id} unlocked={unlocked === 'true'} />
}

function ArticleContent({ article, id, unlocked: initialUnlocked }: { article: any; id: string; unlocked: boolean }) {
  const [isUnlocked, setIsUnlocked] = useState(initialUnlocked)
  const [walletBalance, setWalletBalance] = useState(article?.walletBalance || 100)
  const [spentToday, setSpentToday] = useState(article?.spentToday || 0)

  useEffect(() => {
    if (initialUnlocked) {
      setIsUnlocked(true)
    }
  }, [initialUnlocked])

  if (!article) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/">
            <button className="flex items-center gap-2 text-accent font-bold mb-8 hover:underline">
              <ArrowLeft className="w-4 h-4" />
              Back to Feed
            </button>
          </Link>
          <div className="text-center py-12">
            <h1 className="text-2xl font-black">Article Not Found</h1>
          </div>
        </div>
      </main>
    )
  }

  const handleUnlock = () => {
    setWalletBalance(prev => prev - article.price)
    setSpentToday(prev => prev + article.price)
    setIsUnlocked(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-foreground bg-card sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <button className="flex items-center gap-2 font-bold border-2 border-transparent hover:border-foreground transition-colors px-3 py-2">
              <ArrowLeft className="w-4 h-4" />
              FEED
            </button>
          </Link>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 fill-accent text-accent" />
            <span className="font-bold">{walletBalance} SAT</span>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Meta */}
        <div className="mb-8 pb-8 border-b-2 border-foreground">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-secondary border-2 border-foreground font-bold text-xs uppercase">
              {article.category}
            </span>
            <span className="text-sm text-muted-foreground">{article.date}</span>
          </div>
          <h1 className="text-4xl font-black leading-tight mb-4">{article.title}</h1>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">By</p>
              <p className="font-bold">{article.author}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Price</p>
              <div className="flex items-center gap-2 justify-end">
                <Zap className="w-5 h-5 fill-accent text-accent" />
                <p className="font-black text-lg">{article.price} SAT</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content or Lock Screen */}
        {isUnlocked ? (
          <div className="prose prose-invert max-w-none mb-12">
            <div className="space-y-6 text-base leading-relaxed">
              {article.content.split('\n\n').map((paragraph, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  {paragraph}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="brutalist-card p-12 text-center mb-12">
            <Lock className="w-16 h-16 mx-auto mb-6 opacity-50" />
            <h2 className="text-2xl font-black mb-2">CONTENT LOCKED</h2>
            <p className="text-muted-foreground mb-8">
              This article contains {Math.ceil(article.content.split(' ').length / 100)} minutes of reading.
            </p>
            <button
              onClick={handleUnlock}
              className="brutalist-button inline-flex items-center gap-3"
            >
              <Zap className="w-5 h-5 fill-current" />
              PAY {article.price} SAT TO UNLOCK
            </button>
          </div>
        )}

        {/* Footer Actions */}
        {isUnlocked && (
          <div className="border-t-4 border-foreground pt-8 flex gap-4">
            <button className="flex-1 px-6 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              SHARE
            </button>
            <button className="flex-1 px-6 py-3 font-bold border-2 border-accent-foreground bg-accent text-accent-foreground hover:bg-accent/90 transition-colors flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 fill-current" />
              TIP AUTHOR
            </button>
          </div>
        )}
      </article>

      {/* Related Articles */}
      {isUnlocked && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t-4 border-foreground">
          <h2 className="text-2xl font-black mb-8">MORE FROM THIS AUTHOR</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {['Lightning Network Advances', 'Bitcoin Security Best Practices'].map((title, i) => (
              <Link key={i} href="/">
                <div className="brutalist-card p-6 cursor-pointer group hover:bg-secondary transition-colors">
                  <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Article</p>
                  <h3 className="font-bold text-lg mb-3 group-hover:underline">{title}</h3>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-bold text-sm">2 SAT</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Wallet Panel */}
      <WalletPanel
        balance={walletBalance}
        spentToday={spentToday}
        isConnected={true}
      />
    </main>
  )
}
