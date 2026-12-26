import { useEffect, useMemo, useState } from 'react'
import CoinCard from './components/CoinCard'
import ErrorBanner from './components/ErrorBanner'
import LoadingSpinner from './components/LoadingSpinner'
import SearchBar from './components/SearchBar'
import { CoinError, fetchCoins } from './utils/coinApi'
import type { Coin } from './utils/coinTypes'

const errorMessage = (err: unknown) =>
  err instanceof CoinError
    ? err.message
    : 'Something went wrong. Please try again'

const Home = () => {
  const [coins, setCoins] = useState<Coin[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const result = await fetchCoins()
        if (active) setCoins(result.coins)
      } catch (err) {
        if (active) setError(errorMessage(err))
      } finally {
        if (active) setLoading(false)
      }
    }

    load()

    return () => {
      active = false
    }
  }, [])

  const retry = async () => {
    setLoading(true)
    setError('')

    try {
      const result = await fetchCoins(true)
      setCoins(result.coins)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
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

  return (
    <section className='max-w-5xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold'>Top 50 by market cap</h2>

      {loading && <LoadingSpinner label='Loading prices...' />}

      {!loading && error && (
        <ErrorBanner
          message={error}
          onRetry={retry}
          onDismiss={() => setError('')}
        />
      )}

      {!loading && coins.length > 0 && (
        <>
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

      {!loading && !error && coins.length === 0 && (
        <p className='mt-10 text-center text-gray-500'>No prices to show.</p>
      )}
    </section>
  )
}

export default Home
