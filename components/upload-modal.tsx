'use client'

import { useState } from 'react'
import { X, Upload, AlertCircle } from 'lucide-react'

interface UploadModalProps {
  isOpen: boolean
  onClose: () => void
  onUpload: (data: { title: string; type: 'article' | 'image' | 'meme'; price: number; date: string }) => void
}

export function UploadModal({ isOpen, onClose, onUpload }: UploadModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    type: 'article' as const,
    price: 1,
  })
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = () => {
    if (!formData.title.trim()) {
      setError('Title is required')
      return
    }
    if (formData.price < 1 || formData.price > 10) {
      setError('Price must be between 1 and 10 sats')
      return
    }

    onUpload({
      ...formData,
      date: new Date().toISOString().split('T')[0],
    })

    setFormData({ title: '', type: 'article', price: 1 })
    setError('')
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="brutalist-card w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-foreground">
          <h2 className="text-xl font-black">UPLOAD CONTENT</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-secondary transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-xs uppercase tracking-tight text-muted-foreground mb-2 font-bold">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="Content title..."
              className="w-full px-3 py-2 border-2 border-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-xs uppercase tracking-tight text-muted-foreground mb-2 font-bold">
              Content Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['article', 'image', 'meme'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-3 font-bold border-2 uppercase text-xs transition-colors ${
                    formData.type === type
                      ? 'bg-accent text-accent-foreground border-accent-foreground'
                      : 'border-foreground hover:bg-secondary'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs uppercase tracking-tight text-muted-foreground mb-2 font-bold">
              Price (1-10 sats)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.price}
              onChange={e => setFormData({ ...formData, price: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border-2 border-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="flex gap-2 p-3 bg-destructive/10 border-2 border-destructive">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-destructive" />
              <p className="text-xs text-destructive font-bold">{error}</p>
            </div>
          )}

          {/* Note */}
          <div className="bg-secondary p-3 border-2 border-foreground text-xs">
            <p className="font-bold mb-1">⚠ DRAFT UPLOAD</p>
            <p>Content will be saved as draft. You must publish to make it available for purchase.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t-2 border-foreground">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 font-bold border-2 border-foreground hover:bg-secondary transition-colors"
          >
            CANCEL
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 font-bold border-2 border-accent-foreground bg-accent text-accent-foreground hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
          >
            <Upload className="w-4 h-4" />
            SAVE DRAFT
          </button>
        </div>
      </div>
    </div>
  )
}
