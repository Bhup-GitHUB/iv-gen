'use client'

import { InvoiceData, LineItem } from '@/lib/invoice'

type InvoiceFormProps = {
  data: InvoiceData
  onChange: (data: InvoiceData) => void
}

const currencies = ['USD', 'EUR', 'INR', 'GBP', 'AUD', 'CAD']

const toNumber = (value: string): number => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

export default function InvoiceForm({ data, onChange }: InvoiceFormProps) {
  const updateField = <K extends keyof InvoiceData>(field: K, value: InvoiceData[K]) => {
    onChange({ ...data, [field]: value })
  }

  const updateItem = <K extends keyof LineItem>(index: number, field: K, value: LineItem[K]) => {
    const nextItems = data.items.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    onChange({ ...data, items: nextItems })
  }

  const addItem = () => {
    onChange({ ...data, items: [...data.items, { description: '', quantity: 1, rate: 0 }] })
  }

  const removeItem = (index: number) => {
    const filtered = data.items.filter((_, i) => i !== index)
    onChange({ ...data, items: filtered.length > 0 ? filtered : [{ description: '', quantity: 1, rate: 0 }] })
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Your details</h2>
        <input
          value={data.fromName}
          onChange={(event) => updateField('fromName', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Your name or business"
        />
        <input
          value={data.fromEmail}
          onChange={(event) => updateField('fromEmail', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Your email"
        />
        <textarea
          value={data.fromAddress}
          onChange={(event) => updateField('fromAddress', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Your address"
          rows={3}
        />
      </section>

      <section className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Bill to</h2>
        <input
          value={data.toName}
          onChange={(event) => updateField('toName', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Client name"
        />
        <input
          value={data.toEmail}
          onChange={(event) => updateField('toEmail', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Client email"
        />
        <textarea
          value={data.toAddress}
          onChange={(event) => updateField('toAddress', event.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Client address"
          rows={3}
        />
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs text-gray-500">Invoice number</label>
          <input
            value={data.invoiceNumber}
            onChange={(event) => updateField('invoiceNumber', event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-gray-500">Currency</label>
          <select
            value={data.currency}
            onChange={(event) => updateField('currency', event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-gray-500">Issue date</label>
          <input
            type="date"
            value={data.issueDate}
            onChange={(event) => updateField('issueDate', event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-gray-500">Due date</label>
          <input
            type="date"
            value={data.dueDate}
            onChange={(event) => updateField('dueDate', event.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Line items</h2>
          <button
            type="button"
            onClick={addItem}
            className="rounded-md border border-gray-300 px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            Add item
          </button>
        </div>
        <div className="space-y-3">
          {data.items.map((item, index) => (
            <div key={`${item.description}-${index}`} className="grid grid-cols-1 gap-2 rounded-md border border-gray-200 p-3 sm:grid-cols-12">
              <input
                value={item.description}
                onChange={(event) => updateItem(index, 'description', event.target.value)}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm sm:col-span-6"
                placeholder="Description"
              />
              <input
                type="number"
                inputMode="decimal"
                value={item.quantity}
                onChange={(event) => updateItem(index, 'quantity', toNumber(event.target.value))}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm sm:col-span-2"
                placeholder="Qty"
              />
              <input
                type="number"
                inputMode="decimal"
                value={item.rate}
                onChange={(event) => updateItem(index, 'rate', toNumber(event.target.value))}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm sm:col-span-3"
                placeholder="Rate"
              />
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-600 hover:bg-red-50 sm:col-span-1"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-1">
        <label className="text-xs text-gray-500">Notes or payment terms</label>
        <textarea
          value={data.notes}
          onChange={(event) => updateField('notes', event.target.value)}
          rows={4}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Payment due within 30 days. Bank transfer preferred."
        />
      </section>
    </div>
  )
}
