import { useEffect, useState } from 'react'
import { sections } from '../data/sections'

// Distância do topo (altura do cabeçalho fixo mais uma folga) a partir da qual
// uma seção passa a contar como a seção atual.
const OFFSET = 112

// Devolve o id da seção visível, para o menu marcar onde a pessoa está.
export function useCurrentSection() {
  const [current, setCurrent] = useState(sections[0].id)

  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id)).filter(Boolean)

    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      // No fim da página a última seção pode não alcançar o topo; marca ela mesmo assim.
      if (atEnd) return setCurrent(nodes.at(-1).id)
      const active = nodes.findLast(node => node.getBoundingClientRect().top <= OFFSET)
      setCurrent((active ?? nodes[0]).id)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return current
}
