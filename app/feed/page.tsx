'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ContentCard } from '@/components/content-card'
import { WalletPanel } from '@/components/wallet-panel'
import { useRouter } from 'next/navigation'

const mockContent = [
  {
    id: '1',
    title: 'Understanding Bitcoin Micropayments',
    type: 'article' as const,
    price: 2,
    preview: '/bitcoin-technology-gold.jpg',
    locked: true,
  },
  {
    id: '2',
    title: 'Lightning Network Deep Dive',
    type: 'article' as const,
    price: 2,
    preview: '/lightning-network-electricity.jpg',
    locked: true,
  },
  {
    id: '3',
    title: 'Satoshi Nakamoto Archive',
    type: 'image' as const,
    price: 1,
    preview: '/historic-archive-documents.jpg',
    locked: true,
  },
  {
    id: '4',
    title: 'Bitcoin Hodler Memes Pack',
    type: 'meme' as const,
    price: 1,
    preview: '/funny-meme-crypto.jpg',
    locked: true,
  },
  {
    id: '5',
    title: 'DeFi Explained',
    type: 'article' as const,
    price: 2,
    preview: '/decentralized-finance-abstract.jpg',
    locked: true,
  },
  {
    id: '6',
    title: 'Digital Freedom',
    type: 'image' as const,
    price: 1,
    preview: '/digital-art-freedom.jpg',
    locked: true,
  },
]

export default function FeedPage() {
  const router = useRouter()
  const [walletBalance, setWalletBalance] = useState(100)
  const [spentToday, setSpentToday] = useState(6)
  const [unlockedContent, setUnlockedContent] = useState<Set<string>>(new Set())

  const handleUnlock = (contentId: string) => {
    const content = mockContent.find(c => c.id === contentId)
    if (content) {
      setWalletBalance(prev => prev - content.price)
      setSpentToday(prev => prev + content.price)
      setUnlockedContent(prev => new Set([...prev, contentId]))
      router.push(`/${content.type}/${contentId}?unlocked=true`)
    }
  }

  const handleConnect = () => {
    alert('Lightning wallet connection would be handled here')
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b-4 border-foreground bg-card sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-accent text-accent-foreground flex items-center justify-center font-black text-lg">
                ₿
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight group-hover:underline">SATS PAY</h1>
                <p className="text-xs uppercase tracking-tight text-muted-foreground">
                  Bitcoin Content Platform
                </p>
              </div>
            </div>
          </Link>

          <nav className="hidden sm:flex gap-6">
            <Link href="/feed">
              <button className="font-bold border-b-4 border-accent hover:border-accent/70 transition-colors pb-1">
                FEED
              </button>
            </Link>
            <Link href="/creator">
              <button className="font-bold border-b-2 border-transparent hover:border-foreground transition-colors pb-1">
                CREATORS
              </button>
            </Link>
            <Link href="/earnings">
              <button className="font-bold border-b-2 border-transparent hover:border-foreground transition-colors pb-1">
                EARNINGS
              </button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tight mb-2">LATEST CONTENT</h2>
          <p className="text-sm text-muted-foreground uppercase tracking-tight">
            Pay per piece • No subscriptions • No ads
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockContent.map(content => (
            <ContentCard
              key={content.id}
              {...content}
              locked={!unlockedContent.has(content.id)}
              onUnlock={() => handleUnlock(content.id)}
            />
          ))}
        </div>
      </section>

      {/* Wallet Panel */}
      <WalletPanel
        balance={walletBalance}
        spentToday={spentToday}
        onConnect={handleConnect}
        isConnected={walletBalance > 0}
      />
    </main>
  )
}
