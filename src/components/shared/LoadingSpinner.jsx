import { LoaderCircle } from 'lucide-react'

export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div role="status" aria-label={label}>
      <LoaderCircle aria-hidden="true" className="animate-spin" />
    </div>
  )
}
