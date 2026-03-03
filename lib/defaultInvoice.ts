import { InvoiceData } from '@/lib/invoice'

export function createDefaultInvoice(): InvoiceData {
  return {
    fromName: '',
    fromEmail: '',
    fromAddress: '',
    toName: '',
    toEmail: '',
    toAddress: '',
    invoiceNumber: 'INV-001',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: 0 }],
    notes: '',
    currency: 'USD'
  }
}
