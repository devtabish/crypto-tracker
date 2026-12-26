const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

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

export type Trend = 'up' | 'down' | 'flat' | 'none'

const round2 = (n: number) => Math.round(n * 100) / 100

export const getTrend = (change: number | null): Trend => {
  if (change === null) return 'none'
  const r = round2(change)
  if (r > 0) return 'up'
  if (r < 0) return 'down'
  return 'flat'
}

export const formatChange = (change: number | null): string => {
  const trend = getTrend(change)
  if (change === null || trend === 'none') return 'N/A'
  const abs = Math.abs(round2(change)).toFixed(2)
  if (trend === 'up') return `+${abs}%`
  if (trend === 'down') return `-${abs}%`
  return `${abs}%`
}
