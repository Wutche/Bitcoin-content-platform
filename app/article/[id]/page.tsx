'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Zap, Share2, Lock } from 'lucide-react'
import Link from 'next/link'
import { WalletPanel } from '@/components/wallet-panel'

interface ArticlePageProps {
  params: {
    id: string
  }
  searchParams: {
    unlocked?: string
  }
}

const articleData = {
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
}

export default function ArticlePage({ params, searchParams }: ArticlePageProps) {
  const article = articleData[params.id as keyof typeof articleData]
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [walletBalance, setWalletBalance] = useState(article?.walletBalance || 100)
  const [spentToday, setSpentToday] = useState(article?.spentToday || 0)

  useEffect(() => {
    if (searchParams.unlocked === 'true') {
      setIsUnlocked(true)
    }
  }, [searchParams.unlocked])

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
