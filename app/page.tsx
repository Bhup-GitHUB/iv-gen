'use client'

import { useState } from 'react'
import InvoiceForm from '@/components/InvoiceForm'
import InvoicePreview from '@/components/InvoicePreview'
import ShareButton from '@/components/ShareButton'
import { createDefaultInvoice } from '@/lib/defaultInvoice'
import { InvoiceData } from '@/lib/invoice'

export default function HomePage() {
  const [invoice, setInvoice] = useState<InvoiceData>(createDefaultInvoice)

  return (
    <main className="flex min-h-screen flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
      <section className="flex w-full flex-col border-b border-gray-200 bg-gray-50 lg:h-screen lg:w-1/2 lg:border-b-0 lg:border-r">
        <header className="border-b border-gray-200 bg-white px-4 py-4 sm:px-6">
          <h1 className="text-lg font-semibold text-gray-900">Invoice Builder</h1>
        </header>
        <div className="flex-1 overflow-y-auto">
          <InvoiceForm data={invoice} onChange={setInvoice} />
        </div>
        <div className="border-t border-gray-200 bg-white p-4 sm:p-6">
          <ShareButton data={invoice} />
        </div>
      </section>

      <section className="w-full bg-gray-100 p-4 sm:p-6 lg:h-screen lg:w-1/2 lg:overflow-y-auto">
        <InvoicePreview data={invoice} />
      </section>
    </main>
  )
}
