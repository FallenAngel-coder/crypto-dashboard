type SpinnerProps = {
  size?: 'regular' | 'large'
  label?: string
}

export function Spinner({ size = 'regular', label }: SpinnerProps) {
  return <span className="ui-spinner" data-size={size} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
}
