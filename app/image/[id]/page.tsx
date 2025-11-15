'use client'

import { useState } from 'react'
import { ArrowLeft, Zap, Download, Share2 } from 'lucide-react'
import Link from 'next/link'
import { WalletPanel } from '@/components/wallet-panel'

interface ImagePageProps {
  params: {
    id: string
  }
}

const imageData = {
  '3': {
    title: 'Satoshi Nakamoto Archive - Historic Documents',
    creator: 'CryptoArchive',
    date: '2025-01-10',
    price: 1,
    description: 'Historic archive of Satoshi Nakamoto communications and Bitcoin whitepaper variations. Rare collection.',
    image: '/historic-archive-documents.jpg',
    locked: true,
    metadata: {
      resolution: '4K (3840x2160)',
      format: 'JPEG',
      size: '8.5 MB',
      license: 'Personal Use',
    },
    walletBalance: 85,
    spentToday: 21,
  },
}

export default function ImagePage({ params }: ImagePageProps) {
  const image = imageData[params.id as keyof typeof imageData]
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [walletBalance, setWalletBalance] = useState(image?.walletBalance || 100)
  const [spentToday, setSpentToday] = useState(image?.spentToday || 0)

  if (!image) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/">
            <button className="flex items-center gap-2 text-accent font-bold mb-8 hover:underline">
              <ArrowLeft className="w-4 h-4" />
              Back to Feed
            </button>
          </Link>
          <div className="text-center py-12">
            <h1 className="text-2xl font-black">Image Not Found</h1>
          </div>
        </div>
      </main>
    )
  }

  const handleUnlock = () => {
    setWalletBalance(prev => prev - image.price)
    setSpentToday(prev => prev + image.price)
    setIsUnlocked(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-foreground bg-card sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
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

      {/* Image Viewer */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Image */}
          <div className="lg:col-span-2">
            <div className="brutalist-card overflow-hidden bg-black relative aspect-video">
              {isUnlocked ? (
                <img
                  src={image.image || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-black to-black/50 cursor-pointer group hover:from-black/80">
                  <div className="opacity-30 group-hover:opacity-20 transition-opacity">
                    <img
                      src={image.image || "/placeholder.svg"}
                      alt={image.title}
                      className="w-full h-full object-cover blur-2xl"
                    />
                  </div>
                  <button
                    onClick={handleUnlock}
                    className="absolute brutalist-button flex items-center gap-2"
                  >
                    <Zap className="w-5 h-5 fill-current" />
                    UNLOCK FOR {image.price} SAT
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Info Card */}
            <div className="brutalist-card p-6 mb-6">
              <h1 className="text-xl font-black mb-4 leading-tight">{image.title}</h1>
              <div className="space-y-4">
                <div className="border-b-2 border-foreground pb-4">
                  <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">Creator</p>
                  <p className="font-bold">{image.creator}</p>
                </div>
                <div className="border-b-2 border-foreground pb-4">
                  <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">Published</p>
                  <p className="font-bold text-sm">{image.date}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Description</p>
                  <p className="text-sm leading-relaxed">{image.description}</p>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="brutalist-card p-6 mb-6 bg-secondary">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 fill-accent text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-tight text-muted-foreground">Price</p>
                  <p className="text-2xl font-black">{image.price} SAT</p>
                </div>
              </div>
              {!isUnlocked ? (
                <button
                  onClick={handleUnlock}
                  className="w-full brutalist-button flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  UNLOCK NOW
                </button>
              ) : (
                <div className="text-xs text-center text-accent font-bold">✓ UNLOCKED</div>
              )}
            </div>

            {/* Metadata */}
            {isUnlocked && (
              <div className="brutalist-card p-6 mb-6">
                <h3 className="font-bold mb-4 uppercase text-xs tracking-tight">Image Details</h3>
                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between border-b border-foreground pb-2">
                    <dt className="text-muted-foreground uppercase tracking-tight">Resolution</dt>
                    <dd className="font-bold">{image.metadata.resolution}</dd>
                  </div>
                  <div className="flex justify-between border-b border-foreground pb-2">
                    <dt className="text-muted-foreground uppercase tracking-tight">Format</dt>
                    <dd className="font-bold">{image.metadata.format}</dd>
                  </div>
                  <div className="flex justify-between border-b border-foreground pb-2">
                    <dt className="text-muted-foreground uppercase tracking-tight">Size</dt>
                    <dd className="font-bold">{image.metadata.size}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground uppercase tracking-tight">License</dt>
                    <dd className="font-bold">{image.metadata.license}</dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Actions */}
            {isUnlocked && (
              <div className="space-y-3">
                <button className="w-full px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  DOWNLOAD
                </button>
                <button className="w-full px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-4 h-4" />
                  SHARE
                </button>
              </div>
            )}
          </div>
        </div>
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
