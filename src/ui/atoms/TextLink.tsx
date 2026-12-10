import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

type TextLinkProps = LinkProps & {
  variant?: 'inline' | 'standalone'
}

export function TextLink({ variant = 'inline', className, ...props }: TextLinkProps) {
  return <Link {...props} className={`ui-link ${className ?? ''}`} data-variant={variant} />
}
