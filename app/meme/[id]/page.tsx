'use client'

import { useState } from 'react'
import { ArrowLeft, Zap, Share2, ThumbsUp } from 'lucide-react'
import Link from 'next/link'
import { WalletPanel } from '@/components/wallet-panel'

interface MemePageProps {
  params: {
    id: string
  }
}

const memeData = {
  '4': {
    title: 'Bitcoin Hodler Memes Pack - 50 Collection',
    creator: 'MemeArchive',
    date: '2025-01-08',
    price: 1,
    image: '/funny-meme-crypto.jpg',
    description: 'Curated collection of 50 hilarious Bitcoin hodler memes. Perfect for your crypto group chats.',
    likes: 1247,
    locked: true,
    walletBalance: 85,
    spentToday: 21,
  },
}

export default function MemePage({ params }: MemePageProps) {
  const meme = memeData[params.id as keyof typeof memeData]
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [walletBalance, setWalletBalance] = useState(meme?.walletBalance || 100)
  const [spentToday, setSpentToday] = useState(meme?.spentToday || 0)
  const [liked, setLiked] = useState(false)

  if (!meme) {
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
            <h1 className="text-2xl font-black">Meme Not Found</h1>
          </div>
        </div>
      </main>
    )
  }

  const handleUnlock = () => {
    setWalletBalance(prev => prev - meme.price)
    setSpentToday(prev => prev + meme.price)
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

      {/* Meme Viewer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Meme Display */}
        <div className="brutalist-card overflow-hidden bg-black mb-8 relative aspect-square">
          {isUnlocked ? (
            <img
              src={meme.image || "/placeholder.svg"}
              alt={meme.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-black to-black/50 group cursor-pointer hover:from-black/80">
              <div className="opacity-30 group-hover:opacity-20 transition-opacity">
                <img
                  src={meme.image || "/placeholder.svg"}
                  alt={meme.title}
                  className="w-full h-full object-cover blur-2xl"
                />
              </div>
              <button
                onClick={handleUnlock}
                className="absolute brutalist-button flex items-center gap-2"
              >
                <Zap className="w-5 h-5 fill-current" />
                UNLOCK FOR {meme.price} SAT
              </button>
            </div>
          )}
        </div>

        {/* Info & Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="sm:col-span-2">
            <h1 className="text-2xl sm:text-3xl font-black mb-2 leading-tight">{meme.title}</h1>
            <p className="text-muted-foreground text-sm mb-4">{meme.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-muted-foreground">By {meme.creator}</span>
              <span className="text-muted-foreground">{meme.date}</span>
            </div>
          </div>

          <div className="brutalist-card p-6 bg-secondary">
            <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Price</p>
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 fill-accent text-accent" />
              <p className="text-2xl font-black">{meme.price} SAT</p>
            </div>
            {!isUnlocked ? (
              <button
                onClick={handleUnlock}
                className="w-full brutalist-button text-sm flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-current" />
                UNLOCK
              </button>
            ) : (
              <div className="text-xs text-center text-accent font-bold">✓ UNLOCKED</div>
            )}
          </div>
        </div>

        {/* Interaction Buttons */}
        {isUnlocked && (
          <div className="border-t-4 border-foreground pt-8 flex gap-3">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex-1 px-4 py-3 font-bold border-2 transition-colors flex items-center justify-center gap-2 ${
                liked
                  ? 'bg-accent text-accent-foreground border-accent-foreground'
                  : 'border-foreground hover:bg-secondary'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
              {liked ? 'LIKED' : 'LIKE'}
            </button>
            <button className="flex-1 px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              SHARE
            </button>
            <button className="flex-1 px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors">
              TIP
            </button>
          </div>
        )}

        {/* Comments Section */}
        {isUnlocked && (
          <div className="border-t-4 border-foreground mt-12 pt-12">
            <h2 className="text-2xl font-black mb-6">COMMUNITY ({Math.floor(Math.random() * 50) + 10})</h2>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="brutalist-card p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="font-bold text-sm">BitcoinFan{Math.floor(Math.random() * 9000)}</div>
                    <span className="text-xs text-muted-foreground">Just now</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {[
                      'Haha, this is so accurate 😂',
                      'The best hodler meme collection ever!',
                      'Paying 1 sat was totally worth it',
                    ][i - 1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Wallet Panel */}
      <WalletPanel
        balance={walletBalance}
        spentToday={spentToday}
        isConnected={true}
      />
    </main>
  )
}
