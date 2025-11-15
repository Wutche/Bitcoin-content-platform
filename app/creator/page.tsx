'use client'

import { useState } from 'react'
import { Upload, TrendingUp, DollarSign, Eye, Zap, Plus, Settings } from 'lucide-react'
import Link from 'next/link'
import { WalletPanel } from '@/components/wallet-panel'
import { UploadModal } from '@/components/upload-modal'

interface ContentItem {
  id: string
  title: string
  type: 'article' | 'image' | 'meme'
  price: number
  views: number
  earnings: number
  date: string
  status: 'published' | 'draft'
}

interface EarningsData {
  totalToday: number
  totalThisMonth: number
  totalAllTime: number
  topContent: ContentItem
}

const creatorContent: ContentItem[] = [
  {
    id: '1',
    title: 'Understanding Bitcoin Micropayments',
    type: 'article',
    price: 2,
    views: 234,
    earnings: 468,
    date: '2025-01-15',
    status: 'published',
  },
  {
    id: '2',
    title: 'Lightning Network Deep Dive',
    type: 'article',
    price: 2,
    views: 189,
    earnings: 378,
    date: '2025-01-12',
    status: 'published',
  },
  {
    id: '3',
    title: 'Bitcoin Hodler Memes Pack',
    type: 'meme',
    price: 1,
    views: 1247,
    earnings: 1247,
    date: '2025-01-08',
    status: 'published',
  },
]

const earningsData: EarningsData = {
  totalToday: 156,
  totalThisMonth: 3240,
  totalAllTime: 12580,
  topContent: creatorContent[2],
}

export default function CreatorDashboard() {
  const [uploadOpen, setUploadOpen] = useState(false)
  const [content, setContent] = useState<ContentItem[]>(creatorContent)
  const [walletBalance, setWalletBalance] = useState(12580)

  const handleUpload = (newContent: Omit<ContentItem, 'id' | 'views' | 'earnings' | 'status'>) => {
    const contentItem: ContentItem = {
      id: (content.length + 1).toString(),
      ...newContent,
      views: 0,
      earnings: 0,
      status: 'draft',
    }
    setContent([contentItem, ...content])
    setUploadOpen(false)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b-4 border-foreground bg-card sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-8 h-8 bg-accent text-accent-foreground flex items-center justify-center font-black text-sm">
                ₿
              </div>
              <div className="group-hover:underline">
                <h1 className="text-lg font-black">CREATOR DASHBOARD</h1>
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 font-bold border-2 border-foreground hover:bg-secondary transition-colors">
              <Settings className="w-4 h-4" />
              SETTINGS
            </button>
            <div className="flex items-center gap-2 px-4 py-2 border-2 border-foreground bg-secondary">
              <Zap className="w-4 h-4 fill-accent text-accent" />
              <span className="font-bold">{walletBalance} SAT</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {/* Today */}
          <div className="brutalist-card p-6 bg-secondary">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">Earnings Today</p>
                <p className="text-2xl font-black">{earningsData.totalToday}</p>
              </div>
              <Zap className="w-6 h-6 fill-accent text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">From {content.filter(c => c.status === 'published').length} pieces</p>
          </div>

          {/* Month */}
          <div className="brutalist-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">This Month</p>
                <p className="text-2xl font-black">{earningsData.totalThisMonth}</p>
              </div>
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-xs text-muted-foreground">+23% vs last month</p>
          </div>

          {/* All Time */}
          <div className="brutalist-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">All Time</p>
                <p className="text-2xl font-black">{earningsData.totalAllTime}</p>
              </div>
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-xs text-muted-foreground">Total earnings</p>
          </div>

          {/* Top Content */}
          <div className="brutalist-card p-6 bg-secondary">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">Top Content</p>
                <p className="text-xl font-black leading-tight">Bitcoin Hodler Memes</p>
              </div>
              <Eye className="w-6 h-6" />
            </div>
            <p className="text-xs text-muted-foreground">{earningsData.topContent.views} views</p>
          </div>
        </div>

        {/* Content Management Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black">YOUR CONTENT</h2>
            <button
              onClick={() => setUploadOpen(true)}
              className="brutalist-button flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              UPLOAD NEW
            </button>
          </div>

          {/* Content Table */}
          <div className="brutalist-card overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b-2 border-foreground bg-secondary font-bold text-xs uppercase tracking-tight">
              <div className="col-span-5">Title</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Views</div>
              <div className="col-span-2">Earnings</div>
              <div className="col-span-1">Action</div>
            </div>

            <div className="divide-y-2 divide-foreground">
              {content.map((item, i) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 hover:bg-secondary transition-colors items-center"
                >
                  <div className="sm:col-span-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-secondary border-2 border-foreground flex-shrink-0 flex items-center justify-center font-black">
                        {item.type === 'article' ? '📄' : item.type === 'image' ? '🖼️' : '😂'}
                      </div>
                      <div>
                        <p className="font-bold text-sm line-clamp-2">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-xs uppercase tracking-tight font-bold bg-secondary px-2 py-1 border border-foreground">
                      {item.type}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="font-bold text-sm flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {item.views}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="font-bold text-sm flex items-center gap-1">
                      <Zap className="w-4 h-4 fill-accent text-accent" />
                      {item.earnings}
                    </p>
                  </div>
                  <div className="sm:col-span-1">
                    <button className="font-bold text-xs border border-foreground px-2 py-1 hover:bg-secondary transition-colors">
                      ⋯
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics Chart */}
        <div className="brutalist-card p-6">
          <h3 className="text-lg font-black mb-6">EARNINGS CHART - LAST 7 DAYS</h3>
          <div className="space-y-4">
            {[
              { day: 'MON', earnings: 145, bar: 45 },
              { day: 'TUE', earnings: 189, bar: 59 },
              { day: 'WED', earnings: 123, bar: 38 },
              { day: 'THU', earnings: 234, bar: 73 },
              { day: 'FRI', earnings: 167, bar: 52 },
              { day: 'SAT', earnings: 198, bar: 62 },
              { day: 'SUN', earnings: 156, bar: 49 },
            ].map((data, i) => (
              <div key={i} className="flex items-end gap-4">
                <div className="w-8 font-bold text-xs text-right text-muted-foreground">{data.day}</div>
                <div className="flex-1 bg-secondary border-r-2 border-t-2 border-foreground" style={{ height: `${data.bar}px` }} />
                <div className="w-12 font-bold text-sm text-right flex items-center justify-end gap-1">
                  <Zap className="w-3 h-3 fill-accent text-accent" />
                  {data.earnings}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUpload={handleUpload}
      />

      {/* Wallet Panel */}
      <WalletPanel balance={walletBalance} isConnected={true} />
    </main>
  )
}
