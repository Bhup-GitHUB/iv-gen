import InvoicePreview from '@/components/InvoicePreview'
import { decodeInvoice } from '@/lib/invoice'

type ViewPageProps = {
  searchParams: {
    data?: string
  }
}

export default function ViewPage({ searchParams }: ViewPageProps) {
  const decoded = searchParams.data ? decodeInvoice(searchParams.data) : null

  if (!decoded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <p className="text-sm text-gray-500">Invalid or missing invoice link.</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 sm:py-10">
      <InvoicePreview data={decoded} />
    </main>
  )
}
