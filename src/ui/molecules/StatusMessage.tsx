import { Spinner } from '../atoms/Spinner'

type StatusMessageProps = {
  children: string
  variant?: 'info' | 'loading' | 'error'
}

export function StatusMessage({ children, variant = 'info' }: StatusMessageProps) {
  return (
    <p className="ui-status" data-variant={variant} role={variant === 'error' ? 'alert' : 'status'}>
      {variant === 'loading' && <Spinner />}
      {children}
    </p>
  )
}
