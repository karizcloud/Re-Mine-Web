export function formatCurrency(amount, currencySymbol = '₹') {
  if (amount === null || amount === undefined || amount === '—') return '—'
  if (typeof amount === 'number') {
    return `${currencySymbol}${amount.toLocaleString('en-IN')}`
  }
  return String(amount)
}
