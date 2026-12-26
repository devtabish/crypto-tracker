import { useEffect, useState } from 'react'
import CoinCard from './components/CoinCard'
import ErrorBanner from './components/ErrorBanner'
import LoadingSpinner from './components/LoadingSpinner'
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
        <div className='mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {coins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </div>
      )}

      {!loading && !error && coins.length === 0 && (
        <p className='mt-10 text-center text-gray-500'>No prices to show.</p>
      )}
    </section>
  )
}

export default Home
