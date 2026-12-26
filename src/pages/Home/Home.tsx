import { useState } from 'react'
import { CoinError, fetchCoins } from './utils/coinApi'

const Home = () => {
  const [output, setOutput] = useState('Click the button once')
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    setOutput('Loading...')
    try {
      const coins = await fetchCoins()
      setOutput(
        `${coins.length} coins loaded\n\n` +
          JSON.stringify(coins.slice(0, 3), null, 2),
      )
    } catch (err) {
      setOutput(
        err instanceof CoinError
          ? `ERROR (${err.kind}): ${err.message}`
          : 'Unexpected error',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='max-w-5xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold mb-4'>API test</h2>
      <button
        onClick={run}
        disabled={loading}
        className='px-4 py-2 bg-slate-900 text-white rounded disabled:opacity-60'
      >
        {loading ? 'Loading...' : 'Fetch coins'}
      </button>
      <pre className='mt-4 p-4 bg-white rounded border text-sm whitespace-pre-wrap break-words'>
        {output}
      </pre>
    </section>
  )
}

export default Home
