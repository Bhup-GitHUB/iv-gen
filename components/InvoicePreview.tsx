import { InvoiceData, calcSubtotal } from '@/lib/invoice'

type InvoicePreviewProps = {
  data: InvoiceData
}

const toDisplay = (value: string): string => (value.trim().length > 0 ? value : '—')

const normalizeCurrency = (currency: string): string => {
  try {
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(0)
    return currency
  } catch {
    return 'USD'
  }
}

export default function InvoicePreview({ data }: InvoicePreviewProps) {
  const subtotal = calcSubtotal(data.items)
  const currency = normalizeCurrency(data.currency || 'USD')
  const formatAmount = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value)

  return (
    <div className="mx-auto w-full max-w-4xl rounded-xl bg-white p-6 text-sm text-gray-800 shadow-sm sm:p-10">
      <div className="mb-10 flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">INVOICE</h1>
          <p className="mt-1 text-gray-400">#{toDisplay(data.invoiceNumber)}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-900">{toDisplay(data.fromName)}</p>
          <p className="text-gray-500">{toDisplay(data.fromEmail)}</p>
          <p className="whitespace-pre-line text-gray-500">{toDisplay(data.fromAddress)}</p>
        </div>
      </div>

      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase text-gray-400">Bill To</p>
          <p className="font-semibold text-gray-900">{toDisplay(data.toName)}</p>
          <p className="text-gray-500">{toDisplay(data.toEmail)}</p>
          <p className="whitespace-pre-line text-gray-500">{toDisplay(data.toAddress)}</p>
        </div>
        <div className="space-y-1 text-left sm:text-right">
          <div>
            <span className="text-xs uppercase text-gray-400">Issued </span>
            <span>{toDisplay(data.issueDate)}</span>
          </div>
          <div>
            <span className="text-xs uppercase text-gray-400">Due </span>
            <span className="font-semibold">{toDisplay(data.dueDate)}</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="mb-8 w-full min-w-[520px]">
          <thead>
            <tr className="border-b border-gray-200 text-xs uppercase text-gray-400">
              <th className="pb-2 text-left font-medium">Description</th>
              <th className="pb-2 text-right font-medium">Qty</th>
              <th className="pb-2 text-right font-medium">Rate</th>
              <th className="pb-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, index) => (
              <tr key={`${item.description}-${index}`} className="border-b border-gray-100">
                <td className="py-3">{toDisplay(item.description)}</td>
                <td className="py-3 text-right">{item.quantity}</td>
                <td className="py-3 text-right">{formatAmount(item.rate)}</td>
                <td className="py-3 text-right">{formatAmount(item.quantity * item.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-8 flex justify-end">
        <div className="w-full max-w-56 space-y-2">
          <div className="flex justify-between text-gray-500">
            <span>Subtotal</span>
            <span>{formatAmount(subtotal)}</span>
          </div>
          <div className="flex justify-between border-t pt-2 text-base font-bold text-gray-900">
            <span>Total</span>
            <span>{formatAmount(subtotal)}</span>
          </div>
        </div>
      </div>

      {data.notes.trim().length > 0 ? (
        <div className="border-t pt-4 text-xs text-gray-500">
          <p className="mb-1 font-semibold text-gray-700">Notes</p>
          <p className="whitespace-pre-wrap">{data.notes}</p>
        </div>
      ) : null}
    </div>
  )
}
