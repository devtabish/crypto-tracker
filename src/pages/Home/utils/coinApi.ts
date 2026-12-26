import type { Coin, CoinErrorKind, CoinsResult } from './coinTypes'

const BASE_URL = 'https://api.coingecko.com/api/v3/coins/markets'
const PER_PAGE = 50
const CACHE_MS = 30000

export class CoinError extends Error {
  kind: CoinErrorKind

  constructor(kind: CoinErrorKind, message: string) {
    super(message)
    this.name = 'CoinError'
    this.kind = kind
  }
}

type RawCoin = {
  id?: unknown
  name?: unknown
  symbol?: unknown
  image?: unknown
  current_price?: unknown
  price_change_percentage_24h?: unknown
  market_cap?: unknown
  market_cap_rank?: unknown
}

// Kharab ya adhoora item poori list nahi todta, bas us item ko chhod diya jata hai
const toCoin = (raw: RawCoin): Coin | null => {
  if (
    typeof raw.id !== 'string' ||
    typeof raw.name !== 'string' ||
    typeof raw.symbol !== 'string' ||
    typeof raw.current_price !== 'number'
  ) {
    return null
  }

  return {
    id: raw.id,
    name: raw.name,
    symbol: raw.symbol.toUpperCase(),
    image: typeof raw.image === 'string' ? raw.image : '',
    price: raw.current_price,
    change24h:
      typeof raw.price_change_percentage_24h === 'number'
        ? raw.price_change_percentage_24h
        : null,
    marketCap: typeof raw.market_cap === 'number' ? raw.market_cap : 0,
    rank: typeof raw.market_cap_rank === 'number' ? raw.market_cap_rank : null,
  }
}

const requestCoins = async (): Promise<Coin[]> => {
  const params = new URLSearchParams({
    vs_currency: 'usd',
    order: 'market_cap_desc',
    per_page: String(PER_PAGE),
    page: '1',
    sparkline: 'false',
  })

  let res: Response
  try {
    res = await fetch(`${BASE_URL}?${params}`, {
      signal: AbortSignal.timeout(10000),
    })
  } catch {
    throw new CoinError(
      'network',
      'Could not reach CoinGecko. Check your internet connection, or wait a minute and try again (the free API allows only a few requests per minute)',
    )
  }

  if (res.status === 429)
    throw new CoinError(
      'rate-limit',
      'Too many requests. Please wait a minute and try again',
    )
  if (!res.ok)
    throw new CoinError(
      'server',
      'CoinGecko is having problems. Please try again later',
    )

  let data: unknown
  try {
    data = await res.json()
  } catch {
    throw new CoinError('bad-data', 'CoinGecko sent an unreadable response')
  }

  if (!Array.isArray(data))
    throw new CoinError(
      'bad-data',
      'CoinGecko sent unexpected data. Please try again',
    )

  const coins = data
    .map((item) => toCoin(item as RawCoin))
    .filter((c): c is Coin => c !== null)

  if (coins.length === 0)
    throw new CoinError(
      'bad-data',
      'CoinGecko sent no usable coin data. Please try again',
    )

  return coins
}

let cache: CoinsResult | null = null
let inFlight: Promise<CoinsResult> | null = null

export const fetchCoins = async (force = false): Promise<CoinsResult> => {
  const cached = cache
  if (!force && cached && Date.now() - cached.fetchedAt < CACHE_MS)
    return cached

  const pending = inFlight
  if (pending) return pending

  const promise = (async (): Promise<CoinsResult> => {
    try {
      const coins = await requestCoins()
      const result: CoinsResult = { coins, fetchedAt: Date.now() }
      cache = result
      return result
    } finally {
      inFlight = null
    }
  })()

  inFlight = promise
  return promise
}
