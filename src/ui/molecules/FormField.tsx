import { useId } from 'react'
import type { ReactNode } from 'react'
import { Text } from '../atoms/Text'

type FormFieldProps = {
  label: string
  message?: string
  variant?: 'default' | 'invalid'
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: true }) => ReactNode
}

export function FormField({ label, message, variant = 'default', children }: FormFieldProps) {
  const id = useId()
  const messageId = message ? `${id}-message` : undefined

  return (
    <div className="ui-field" data-variant={variant}>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-describedby': messageId, 'aria-invalid': variant === 'invalid' ? true : undefined })}
      {message && <Text id={messageId} as="small" variant="muted">{message}</Text>}
    </div>
  )
}
