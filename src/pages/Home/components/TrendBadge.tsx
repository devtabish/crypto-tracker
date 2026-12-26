import { formatChange, getTrend } from '../utils/format'

type Props = {
  change: number | null
}

const styles = {
  up: { box: 'bg-green-50 text-green-700', arrow: '▲' },
  down: { box: 'bg-red-50 text-red-700', arrow: '▼' },
  flat: { box: 'bg-gray-100 text-gray-600', arrow: '–' },
  none: { box: 'bg-gray-100 text-gray-500', arrow: '' },
}

const TrendBadge = ({ change }: Props) => {
  const trend = getTrend(change)
  const text = formatChange(change)
  const s = styles[trend]

  const label =
    trend === 'none'
      ? '24 hour change not available'
      : trend === 'flat'
        ? 'Unchanged in the last 24 hours'
        : `${trend === 'up' ? 'Up' : 'Down'} ${text.replace(/^[+-]/, '')} in the last 24 hours`

  return (
    <span
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${s.box}`}
    >
      {s.arrow && <span aria-hidden='true'>{s.arrow}</span>}
      {text}
      <span className='font-normal opacity-70'>24h</span>
    </span>
  )
}

export default TrendBadge
