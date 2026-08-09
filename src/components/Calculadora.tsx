import type { JSX } from 'react'

import { Display } from './Display'
import { Botao, type VarianteBotao } from './Botao'
import './Calculadora.css'

// import { useState } from 'react'
// import { somar, subtrair, multiplicar, dividir } from '../utils/calculadora'

/** Operações que a calculadora entende. */
export type Operacao = '+' | '-' | '*' | '/'

interface Tecla {
  label: string
  variante: VarianteBotao
}

/**
 * Ordem de leitura = ordem visual no grid de 4 colunas.
 * O "C" é 'limpar' e ocupa a linha inteira (ver .botao--limpar no CSS).
 */
const TECLAS: Tecla[] = [
  { label: 'C', variante: 'limpar' },

  { label: '7', variante: 'numero' },
  { label: '8', variante: 'numero' },
  { label: '9', variante: 'numero' },
  { label: '/', variante: 'operacao' },

  { label: '4', variante: 'numero' },
  { label: '5', variante: 'numero' },
  { label: '6', variante: 'numero' },
  { label: '*', variante: 'operacao' },

  { label: '1', variante: 'numero' },
  { label: '2', variante: 'numero' },
  { label: '3', variante: 'numero' },
  { label: '-', variante: 'operacao' },

  { label: '0', variante: 'numero' },
  { label: '.', variante: 'numero' },
  { label: '=', variante: 'igual' },
  { label: '+', variante: 'operacao' },
]

export function Calculadora(): JSX.Element {
  function aoClicar(tecla: string): void {
    console.log('clicou em', tecla)
  }

  return (
    <div className="calculadora">
      {/* TODO: trocar o "0" fixo pelo valor que vem do seu estado. */}
      <Display valor="0" />

      <div className="calculadora__teclado">
        {TECLAS.map((tecla) => (
          <Botao
            key={tecla.label}
            label={tecla.label}
            variante={tecla.variante}
            onClick={() => aoClicar(tecla.label)}
          />
        ))}
      </div>
    </div>
  )
}
