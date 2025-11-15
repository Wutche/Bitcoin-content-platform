'use client'

import { useState } from 'react'
import { X, Zap, QrCode, Copy, Check } from 'lucide-react'
import {
  initiateWalletConnection,
  generateLNURLQR,
} from '@/lib/lightning'

interface LightningConnectorProps {
  isOpen: boolean
  onClose: () => void
  onConnect: (address: string) => void
}

export function LightningConnector({
  isOpen,
  onClose,
  onConnect,
}: LightningConnectorProps) {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>(
    'idle'
  )
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const handleConnect = async () => {
    setStatus('connecting')
    setError('')

    try {
      await initiateWalletConnection(
        (connectedAddress: string) => {
          setAddress(connectedAddress)
          setStatus('connected')
          onConnect(connectedAddress)
        },
        (err: string) => {
          setError(err)
          setStatus('error')
        }
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed')
      setStatus('error')
    }
  }

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="brutalist-card w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-foreground">
          <h2 className="text-xl font-black flex items-center gap-2">
            <Zap className="w-5 h-5 fill-current" />
            CONNECT LIGHTNING WALLET
          </h2>
          <button
            onClick={onClose}
            disabled={status === 'connecting'}
            className="p-1 hover:bg-secondary transition-colors disabled:opacity-50"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {status === 'idle' && (
            <>
              <div className="text-center space-y-4">
                <QrCode className="w-12 h-12 mx-auto opacity-50" />
                <div>
                  <p className="font-bold text-sm">Scan with your Lightning wallet</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    We support Lightning Address, LNURL-pay, and direct BOLT11 payments
                  </p>
                </div>
              </div>

              <div className="bg-secondary p-6 border-2 border-foreground">
                <div className="bg-white p-4 border-2 border-foreground aspect-square flex items-center justify-center">
                  <svg
                    width="200"
                    height="200"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="200" height="200" fill="white" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="black" strokeWidth="3" />
                    <circle
                      cx="150"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="black"
                      strokeWidth="3"
                    />
                    <circle cx="100" cy="150" r="40" fill="none" stroke="black" strokeWidth="3" />
                    <circle cx="100" cy="100" r="15" fill="black" />
                  </svg>
                </div>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Mock QR Code - scan with supported wallet
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleConnect}
                  className="flex-1 brutalist-button flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  CONNECT
                </button>
              </div>
            </>
          )}

          {status === 'connecting' && (
            <div className="text-center space-y-4 py-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary border-2 border-foreground mx-auto">
                <Zap className="w-6 h-6 animate-bounce fill-accent text-accent" />
              </div>
              <p className="font-bold">Connecting to wallet...</p>
              <p className="text-xs text-muted-foreground">
                Complete the payment in your Lightning wallet
              </p>
            </div>
          )}

          {status === 'connected' && (
            <>
              <div className="bg-secondary p-4 border-2 border-foreground text-center">
                <p className="text-xs uppercase tracking-tight text-muted-foreground mb-2">
                  Connected Address
                </p>
                <p className="font-bold text-sm break-all mb-3">{address}</p>
                <button
                  onClick={handleCopyAddress}
                  className="w-full px-3 py-2 text-xs font-bold border border-foreground hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      COPY ADDRESS
                    </>
                  )}
                </button>
              </div>

              <div className="bg-accent/10 p-4 border-2 border-accent text-xs">
                <p className="font-bold text-accent mb-1">✓ WALLET CONNECTED</p>
                <p>You can now purchase content instantly with Lightning payments</p>
              </div>
            </>
          )}

          {status === 'error' && (
            <div className="bg-destructive/10 p-4 border-2 border-destructive">
              <p className="font-bold text-destructive text-sm mb-2">Connection Failed</p>
              <p className="text-xs text-destructive mb-4">{error}</p>
              <button
                onClick={() => {
                  setStatus('idle')
                  setError('')
                }}
                className="w-full px-3 py-2 text-xs font-bold border-2 border-destructive hover:bg-destructive/10 transition-colors"
              >
                TRY AGAIN
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t-2 border-foreground p-6">
          <p className="text-xs text-muted-foreground text-center">
            Supported wallets: Breez • Phoenix • BlueWallet • Wallet of Satoshi
          </p>
        </div>
      </div>
    </div>
  )
}
