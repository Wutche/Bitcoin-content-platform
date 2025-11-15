'use client'

import { useState } from 'react'
import { Lock } from 'lucide-react'
import Link from 'next/link'
import { PayModal } from './pay-modal'

interface ContentCardProps {
  id: string
  title: string
  type: 'article' | 'image' | 'meme'
  price: number
  preview?: string
  locked?: boolean
  onUnlock?: () => void
}

export function ContentCard({
  id,
  title,
  type,
  price,
  preview,
  locked = true,
  onUnlock,
}: ContentCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(!locked)

  const handleUnlock = () => {
    setIsUnlocked(true)
    setIsOpen(false)
    onUnlock?.()
  }

  const contentLink = `/${type}/${id}`

  return (
    <>
      <div className="brutalist-card group relative overflow-hidden bg-muted">
        <Link href={isUnlocked ? contentLink : '#'}>
          <div className="relative aspect-square overflow-hidden bg-secondary cursor-pointer">
            {/* Preview Image */}
            {preview ? (
              <img
                src={preview || '/placeholder.svg'}
                alt={title}
                className={`h-full w-full object-cover transition-opacity ${
                  isUnlocked ? 'opacity-100' : 'opacity-30 blur-sm'
                }`}
              />
            ) : (
              <div className="flex items-center justify-center h-full bg-gradient-to-br from-muted to-muted-foreground">
                <div className="text-center">
                  <div className="text-4xl font-black text-muted-foreground opacity-20">
                    {type === 'article' ? '📄' : type === 'image' ? '🖼️' : '😂'}
                  </div>
                </div>
              </div>
            )}

            {/* Lock Overlay */}
            {!isUnlocked && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 group-hover:bg-black/40 transition-colors">
                <Lock className="w-8 h-8 text-white mb-3" />
                <div className="text-white font-bold text-lg">{price} sat</div>
              </div>
            )}

            {/* Hover CTA - Only show unlock button when locked */}
            {!isUnlocked && (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  setIsOpen(true)
                }}
                className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
              >
                <div className="bg-accent text-accent-foreground px-4 py-2 font-bold border-2 border-accent-foreground">
                  UNLOCK FOR {price} SAT
                </div>
              </button>
            )}
          </div>
        </Link>

        {/* Card Footer */}
        <div className="p-4 border-t-2 border-foreground">
          <h3 className="font-bold text-sm line-clamp-2">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-tight">
            {type}
          </p>
        </div>
      </div>

      <PayModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={handleUnlock}
        price={price}
        contentTitle={title}
      />
    </>
  )
}
