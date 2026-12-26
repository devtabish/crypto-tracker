import { useEffect, useMemo, useRef, useState } from 'react'
import CoinCard from './components/CoinCard'
import ErrorBanner from './components/ErrorBanner'
import LoadingSpinner from './components/LoadingSpinner'
import RefreshBar from './components/RefreshBar'
import SearchBar from './components/SearchBar'
import { CoinError, fetchCoins } from './utils/coinApi'
import type { Coin } from './utils/coinTypes'

const errorMessage = (err: unknown) =>
  err instanceof CoinError
    ? err.message
    : 'Something went wrong. Please try again'

const Home = () => {
  const [coins, setCoins] = useState<Coin[]>([])
  const [fetchedAt, setFetchedAt] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [query, setQuery] = useState('')
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  const load = async (force: boolean) => {
    setError('')
    try {
      const result = await fetchCoins(force)
      if (!mounted.current) return
      setCoins(result.coins)
      setFetchedAt(result.fetchedAt)
    } catch (err) {
      if (mounted.current) setError(errorMessage(err))
    }
  }

  useEffect(() => {
    const init = async () => {
      await load(false)
      if (mounted.current) setLoading(false)
    }
    init()
  }, [])

  const handleRefresh = async () => {
    if (refreshing) return
    setRefreshing(true)
    await load(true)
    if (mounted.current) setRefreshing(false)
  }

  // Filter sirf memory wali list par chalta hai, koi API call nahi
  const search = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      search === ''
        ? coins
        : coins.filter(
            (c) =>
              c.name.toLowerCase().indexOf(search) !== -1 ||
              c.symbol.toLowerCase().indexOf(search) !== -1,
          ),
    [coins, search],
  )

  const showSpinner = loading || (refreshing && coins.length === 0)

  return (
    <section className='max-w-5xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold'>Top 50 by market cap</h2>

      {showSpinner && <LoadingSpinner label='Loading prices...' />}

      {!showSpinner && error && (
        <ErrorBanner
          message={error}
          onRetry={handleRefresh}
          onDismiss={() => setError('')}
        />
      )}

      {!showSpinner && coins.length > 0 && (
        <>
          <RefreshBar
            fetchedAt={fetchedAt}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          <SearchBar value={query} onChange={setQuery} />

          <p className='mt-3 text-sm text-gray-500' aria-live='polite'>
            Showing {filtered.length} of {coins.length} coins
          </p>

          {filtered.length > 0 ? (
            <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {filtered.map((coin) => (
                <CoinCard key={coin.id} coin={coin} />
              ))}
            </div>
          ) : (
            <div className='mt-10 text-center text-gray-500'>
              <p className='break-words'>No coins match "{query.trim()}".</p>
              <button
                onClick={() => setQuery('')}
                className='mt-3 rounded border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-50'
              >
                Clear search
              </button>
            </div>
          )}
        </>
      )}

      {!showSpinner && !error && coins.length === 0 && (
        <p className='mt-10 text-center text-gray-500'>No prices to show.</p>
      )}
    </section>
  )
}

export default Home
