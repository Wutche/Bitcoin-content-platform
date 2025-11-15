'use client'

import { useState } from 'react'
import { Zap, ChevronDown } from 'lucide-react'

interface WalletPanelProps {
  balance?: number
  spentToday?: number
  onConnect?: () => void
  isConnected?: boolean
}

export function WalletPanel({
  balance = 0,
  spentToday = 0,
  onConnect,
  isConnected = false,
}: WalletPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Expanded Panel */}
      {isExpanded && (
        <div className="brutalist-card mb-4 w-72 bg-card">
          <div className="p-4 space-y-4">
            {/* Balance */}
            <div className="border-b-2 border-foreground pb-4">
              <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">
                Wallet Balance
              </p>
              <div className="flex items-baseline gap-2">
                <Zap className="w-5 h-5 fill-accent text-accent" />
                <span className="text-2xl font-black">{balance}</span>
                <span className="text-sm font-bold">SAT</span>
              </div>
            </div>

            {/* Spent Today */}
            <div className="border-b-2 border-foreground pb-4">
              <p className="text-xs uppercase tracking-tight text-muted-foreground mb-1">
                Spent Today
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black">{spentToday}</span>
                <span className="text-sm font-bold">SAT</span>
              </div>
            </div>

            {/* Transaction History */}
            <div>
              <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">
                Recent Payments
              </p>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                <div className="flex justify-between text-xs p-2 bg-secondary">
                  <span>Article: "Bitcoin 101"</span>
                  <span className="font-bold">-2 SAT</span>
                </div>
                <div className="flex justify-between text-xs p-2 bg-secondary">
                  <span>Meme Collection</span>
                  <span className="font-bold">-1 SAT</span>
                </div>
                <div className="flex justify-between text-xs p-2 bg-secondary">
                  <span>Image: Nature</span>
                  <span className="font-bold">-1 SAT</span>
                </div>
              </div>
            </div>

            {/* Action */}
            {!isConnected ? (
              <button
                onClick={onConnect}
                className="w-full brutalist-button mt-4"
              >
                CONNECT WALLET
              </button>
            ) : (
              <div className="text-xs text-center text-accent font-bold">
                ✓ WALLET CONNECTED
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="brutalist-button w-full flex items-center justify-center gap-2"
      >
        <Zap className="w-5 h-5 fill-current" />
        {balance} SAT
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>
    </div>
  )
}
