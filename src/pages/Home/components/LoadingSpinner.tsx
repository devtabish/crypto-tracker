type Props = {
  label?: string
}

const LoadingSpinner = ({ label = 'Loading...' }: Props) => (
  <div
    role='status'
    aria-live='polite'
    className='mt-10 flex flex-col items-center gap-3 text-gray-600'
  >
    <div className='h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800' />
    <p>{label}</p>
  </div>
)

export default LoadingSpinner
