'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, DollarSign, Eye, Zap, Download } from 'lucide-react'
import { WalletPanel } from '@/components/wallet-panel'

interface EarningMetric {
  date: string
  earnings: number
  views: number
  transactions: number
}

const earningsChartData: EarningMetric[] = [
  { date: 'Mon', earnings: 145, views: 456, transactions: 23 },
  { date: 'Tue', earnings: 189, views: 521, transactions: 31 },
  { date: 'Wed', earnings: 123, views: 389, transactions: 18 },
  { date: 'Thu', earnings: 234, views: 612, transactions: 42 },
  { date: 'Fri', earnings: 167, views: 498, transactions: 29 },
  { date: 'Sat', earnings: 198, views: 534, transactions: 35 },
  { date: 'Sun', earnings: 156, views: 467, transactions: 26 },
]

const topPerformers = [
  { rank: 1, title: 'Bitcoin Hodler Memes Pack', earnings: 1247, views: 1247, type: 'meme' },
  { rank: 2, title: 'Understanding Bitcoin Micropayments', earnings: 468, views: 234, type: 'article' },
  { rank: 3, title: 'Lightning Network Deep Dive', earnings: 378, views: 189, type: 'article' },
]

export default function EarningsPage() {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'all'>('week')
  const [walletBalance] = useState(12580)

  const totalEarnings = earningsChartData.reduce((sum, item) => sum + item.earnings, 0)
  const totalViews = earningsChartData.reduce((sum, item) => sum + item.views, 0)
  const totalTransactions = earningsChartData.reduce((sum, item) => sum + item.transactions, 0)
  const avgEarnings = Math.round(totalEarnings / earningsChartData.length)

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
              <button className="font-bold border-b-2 border-transparent hover:border-foreground transition-colors pb-1">
                FEED
              </button>
            </Link>
            <Link href="/creator">
              <button className="font-bold border-b-2 border-transparent hover:border-foreground transition-colors pb-1">
                CREATORS
              </button>
            </Link>
            <Link href="/earnings">
              <button className="font-bold border-b-4 border-accent hover:border-accent/70 transition-colors pb-1">
                EARNINGS
              </button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-black tracking-tight mb-2">EARNINGS ANALYTICS</h1>
          <p className="text-muted-foreground uppercase tracking-tight text-sm">Track your Bitcoin content performance</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="brutalist-card p-6 bg-secondary">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Total Earnings</p>
                <p className="text-3xl font-black">{totalEarnings}</p>
              </div>
              <Zap className="w-6 h-6 fill-accent text-accent flex-shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground">This week</p>
          </div>

          <div className="brutalist-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Total Views</p>
                <p className="text-3xl font-black">{totalViews}</p>
              </div>
              <Eye className="w-6 h-6 flex-shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground">Unique visitors</p>
          </div>

          <div className="brutalist-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Transactions</p>
                <p className="text-3xl font-black">{totalTransactions}</p>
              </div>
              <DollarSign className="w-6 h-6 flex-shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground">Payments received</p>
          </div>

          <div className="brutalist-card p-6 bg-secondary">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">Avg Daily</p>
                <p className="text-3xl font-black">{avgEarnings}</p>
              </div>
              <TrendingUp className="w-6 h-6 flex-shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground">Average per day</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Earnings Chart */}
          <div className="brutalist-card p-6">
            <div className="mb-6">
              <h3 className="text-lg font-black mb-2">EARNINGS TREND</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-tight">Last 7 days</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={earningsChartData}>
                <CartesianGrid stroke="var(--foreground)" strokeDasharray="4" />
                <XAxis dataKey="date" stroke="var(--foreground)" />
                <YAxis stroke="var(--foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)',
                    border: '2px solid var(--foreground)',
                    color: 'var(--foreground)'
                  }}
                />
                <Bar dataKey="earnings" fill="var(--accent)" stroke="var(--foreground)" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Views Chart */}
          <div className="brutalist-card p-6">
            <div className="mb-6">
              <h3 className="text-lg font-black mb-2">VIEWS ANALYTICS</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-tight">Last 7 days</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={earningsChartData}>
                <CartesianGrid stroke="var(--foreground)" strokeDasharray="4" />
                <XAxis dataKey="date" stroke="var(--foreground)" />
                <YAxis stroke="var(--foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)',
                    border: '2px solid var(--foreground)',
                    color: 'var(--foreground)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="views" 
                  stroke="var(--accent)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--accent)', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performers */}
        <div className="brutalist-card overflow-hidden">
          <div className="p-6 border-b-2 border-foreground">
            <h3 className="text-lg font-black mb-2">TOP PERFORMING CONTENT</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-tight">Your best earners this week</p>
          </div>

          <div className="divide-y-2 divide-foreground">
            {topPerformers.map((content) => (
              <div key={content.rank} className="p-6 hover:bg-secondary transition-colors flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-8 h-8 flex items-center justify-center bg-secondary border-2 border-foreground font-black text-sm">
                    #{content.rank}
                  </div>
                  <div>
                    <p className="font-bold">{content.title}</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-tight">{content.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-tight mb-1">Earnings</p>
                    <p className="font-black flex items-center gap-1">
                      <Zap className="w-4 h-4 fill-accent text-accent" />
                      {content.earnings}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-tight mb-1">Views</p>
                    <p className="font-black">{content.views}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Button */}
        <div className="mt-12 flex justify-center">
          <button className="brutalist-button flex items-center gap-2">
            <Download className="w-5 h-5" />
            EXPORT REPORT
          </button>
        </div>
      </div>

      {/* Wallet Panel */}
      <WalletPanel balance={walletBalance} isConnected={true} />
    </main>
  )
}
