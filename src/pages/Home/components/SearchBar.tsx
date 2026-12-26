import type { KeyboardEvent } from 'react'

type Props = {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: Props) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') onChange('')
  }

  return (
    <div className='relative mt-6'>
      <input
        type='text'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={40}
        placeholder='Search by name or symbol, e.g. bitcoin or ETH'
        aria-label='Search coins'
        className='w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-slate-500'
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label='Clear search'
          className='absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-lg leading-none text-gray-500 hover:bg-gray-100'
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default SearchBar
