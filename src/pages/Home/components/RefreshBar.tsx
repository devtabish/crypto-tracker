import { useEffect, useState } from 'react'

const COOLDOWN_SECONDS = 30

type Props = {
  fetchedAt: number | null
  refreshing: boolean
  onRefresh: () => void
}

const timeAgo = (seconds: number) => {
  if (seconds < 5) return 'just now'
  if (seconds < 60) return `${seconds} seconds ago`
  const m = Math.floor(seconds / 60)
  return m === 1 ? '1 minute ago' : `${m} minutes ago`
}

const RefreshBar = ({ fetchedAt, refreshing, onRefresh }: Props) => {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (fetchedAt === null) return null

  const elapsed = Math.max(0, Math.floor((now - fetchedAt) / 1000))
  const wait = Math.max(0, COOLDOWN_SECONDS - elapsed)
  const disabled = refreshing || wait > 0

  return (
    <div className='mt-3 flex flex-wrap items-center justify-between gap-3'>
      <p className='text-sm text-gray-500'>Updated {timeAgo(elapsed)}</p>
      <button
        onClick={onRefresh}
        disabled={disabled}
        className='rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60'
      >
        {refreshing
          ? 'Refreshing...'
          : wait > 0
            ? `Refresh in ${wait}s`
            : 'Refresh'}
      </button>
    </div>
  )
}

export default RefreshBar
