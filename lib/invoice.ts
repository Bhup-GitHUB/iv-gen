export type LineItem = {
  description: string
  quantity: number
  rate: number
}

export type InvoiceData = {
  fromName: string
  fromEmail: string
  fromAddress: string
  toName: string
  toEmail: string
  toAddress: string
  invoiceNumber: string
  issueDate: string
  dueDate: string
  items: LineItem[]
  notes: string
  currency: string
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isLineItem = (value: unknown): value is LineItem => {
  if (!isObject(value)) {
    return false
  }

  return (
    typeof value.description === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isFinite(value.quantity) &&
    typeof value.rate === 'number' &&
    Number.isFinite(value.rate)
  )
}

export function sanitizeInvoice(data: unknown): InvoiceData | null {
  if (!isObject(data)) {
    return null
  }

  if (!Array.isArray(data.items) || !data.items.every(isLineItem)) {
    return null
  }

  const candidate: InvoiceData = {
    fromName: typeof data.fromName === 'string' ? data.fromName : '',
    fromEmail: typeof data.fromEmail === 'string' ? data.fromEmail : '',
    fromAddress: typeof data.fromAddress === 'string' ? data.fromAddress : '',
    toName: typeof data.toName === 'string' ? data.toName : '',
    toEmail: typeof data.toEmail === 'string' ? data.toEmail : '',
    toAddress: typeof data.toAddress === 'string' ? data.toAddress : '',
    invoiceNumber: typeof data.invoiceNumber === 'string' ? data.invoiceNumber : '',
    issueDate: typeof data.issueDate === 'string' ? data.issueDate : '',
    dueDate: typeof data.dueDate === 'string' ? data.dueDate : '',
    items: data.items,
    notes: typeof data.notes === 'string' ? data.notes : '',
    currency: typeof data.currency === 'string' ? data.currency : 'USD'
  }

  return candidate
}

export function encodeInvoice(data: InvoiceData): string {
  return btoa(encodeURIComponent(JSON.stringify(data)))
}

export function decodeInvoice(encoded: string): InvoiceData | null {
  try {
    const parsed = JSON.parse(decodeURIComponent(atob(encoded)))
    return sanitizeInvoice(parsed)
  } catch {
    return null
  }
}

export function calcSubtotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.rate, 0)
}
