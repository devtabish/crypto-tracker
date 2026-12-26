import type { Coin } from '../utils/coinTypes'
import { formatMarketCap, formatPrice } from '../utils/format'
import TrendBadge from './TrendBadge'

type Props = {
  coin: Coin
}

const CoinCard = ({ coin }: Props) => {
  return (
    <article className='rounded-xl border border-gray-200 bg-white p-4 shadow-sm'>
      <div className='flex items-center gap-3'>
        {coin.image ? (
          <img
            src={coin.image}
            alt=''
            width={40}
            height={40}
            loading='lazy'
            className='h-10 w-10 shrink-0 rounded-full'
          />
        ) : (
          <div className='h-10 w-10 shrink-0 rounded-full bg-gray-200' />
        )}

        <div className='min-w-0'>
          <h3 className='truncate font-semibold text-gray-900'>{coin.name}</h3>
          <p className='text-sm text-gray-500'>{coin.symbol}</p>
        </div>

        {coin.rank !== null && (
          <span className='ml-auto shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600'>
            #{coin.rank}
          </span>
        )}
      </div>

      <div className='mt-4 flex flex-wrap items-center justify-between gap-2'>
        <p className='text-2xl font-bold text-gray-900'>
          {formatPrice(coin.price)}
        </p>
        <TrendBadge change={coin.change24h} />
      </div>

      <p className='mt-2 text-sm text-gray-500'>
        Market cap {formatMarketCap(coin.marketCap)}
      </p>
    </article>
  )
}

export default CoinCard
