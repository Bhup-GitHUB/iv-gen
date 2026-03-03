'use client'

import { useState } from 'react'
import { InvoiceData, encodeInvoice } from '@/lib/invoice'

type ShareButtonProps = {
  data: InvoiceData
}

export default function ShareButton({ data }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleShare = async () => {
    const encoded = encodeInvoice(data)
    const url = `${window.location.origin}/view?data=${encoded}`

    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setError('')
      window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
      setError('Unable to copy link automatically. Please copy from the address bar.')
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleShare}
        className="w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
      >
        {copied ? 'Link copied' : 'Copy share link'}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  )
}
