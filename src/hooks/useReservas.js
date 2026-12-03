import { useEffect, useState } from 'react'

const CHAVE_RESERVAS = 'desafio2.reservas'

export default function useReservas() 
{


const [reservas, setReservas] = useState(() => {
  try {
    const texto = localStorage.getItem(CHAVE_RESERVAS)
    const dados = JSON.parse(texto ?? '[]')
    return Array.isArray(dados) ? dados : []
  } catch {
    return []
  }
})

useEffect(() => {
  localStorage.setItem(CHAVE_RESERVAS, JSON.stringify(reservas))
}, [reservas])

    const todasAsVagas = Array.from({ length: 20 }, (_, indice) => indice + 1)

    const vagasLivres = todasAsVagas.filter((vaga) =>
    !reservas.some((reserva) => reserva.vaga === vaga)
    )

    function salvarReserva(dados) {
    const novaReserva = {
    ...dados,
    id: crypto.randomUUID(),
    vaga: Number(dados.vaga),
      }

    setReservas((listaAtual) => [...listaAtual, novaReserva])
    }

    function removerReserva(id) {
  setReservas((listaAtual) =>
    listaAtual.filter((reserva) => reserva.id !== id)
      )
    }

    return { reservas, vagasLivres, salvarReserva, removerReserva }

}