'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import {
  WalletState,
  Transaction,
  createWalletState,
  updateWalletBalance,
  createTransaction,
} from './lightning'

interface WalletContextType {
  wallet: WalletState
  transactions: Transaction[]
  connectWallet: (address: string, initialBalance: number) => void
  addTransaction: (transaction: Transaction) => void
  deductBalance: (amount: number, contentId: string, contentTitle: string) => void
  addBalance: (amount: number) => void
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>(createWalletState(0))
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const connectWallet = (address: string, initialBalance: number) => {
    setWallet(prev => ({
      ...prev,
      address,
      balance: initialBalance,
      connected: true,
    }))
  }

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev])
  }

  const deductBalance = (amount: number, contentId: string, contentTitle: string) => {
    setWallet(prev => updateWalletBalance(prev, amount, 'subtract'))
    const transaction = createTransaction('payment', amount, contentId, contentTitle)
    addTransaction(transaction)
  }

  const addBalance = (amount: number) => {
    setWallet(prev => updateWalletBalance(prev, amount, 'add'))
  }

  const disconnect = () => {
    setWallet(createWalletState(0))
    setTransactions([])
  }

  return (
    <WalletContext.Provider
      value={{
        wallet,
        transactions,
        connectWallet,
        addTransaction,
        deductBalance,
        addBalance,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within WalletProvider')
  }
  return context
}
