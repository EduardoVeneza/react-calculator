import type { JSX } from 'react'

export interface DisplayProps {
  /** Texto já formatado que deve aparecer na tela da calculadora. */
  valor: string
}

export function Display({ valor }: DisplayProps): JSX.Element {
  return (
    <div className="display" role="status" aria-live="polite">
      {valor}
    </div>
  )
}
