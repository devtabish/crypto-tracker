export type Coin = {
  id: string
  name: string
  symbol: string
  image: string
  price: number
  change24h: number | null
  marketCap: number
  rank: number | null
}

export type CoinErrorKind = 'network' | 'rate-limit' | 'server' | 'bad-data'

export type CoinsResult = { coins: Coin[]; fetchedAt: number }
