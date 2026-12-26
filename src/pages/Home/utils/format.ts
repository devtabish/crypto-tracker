const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

// Sasti coins (jaise $0.00001234) ke liye zyada decimals
const usdSmall = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 8,
})

export const formatPrice = (n: number) =>
  n >= 1 ? usd.format(n) : usdSmall.format(n)

export const formatMarketCap = (n: number) => {
  if (n <= 0) return 'N/A'
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`
  return usd.format(n)
}
