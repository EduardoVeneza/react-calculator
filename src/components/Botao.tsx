import type { JSX } from 'react'

/** Só muda a aparência do botão — não muda o comportamento. */
export type VarianteBotao = 'numero' | 'operacao' | 'igual' | 'limpar'

export interface BotaoProps {
  /** O que aparece escrito no botão: "7", "+", "=", "C"... */
  label: string
  /** Chamado quando o usuário clica. Quem passa decide o que acontece. */
  onClick: () => void
  /** Estilo visual da tecla. Padrão: 'numero'. */
  variante?: VarianteBotao
}

export function Botao({
  label,
  onClick,
  variante = 'numero',
}: BotaoProps): JSX.Element {
  return (
    <button
      type="button"
      className={`botao botao--${variante}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
