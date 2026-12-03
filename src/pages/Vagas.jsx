import React from 'react'

export default function Vagas({ vagasLivres }) {
  return (
    <section>
      <h2>Vagas disponíveis</h2>
      <p>Total de vagas livres: {vagasLivres.length}</p>

      <ul className="grade-vagas">
        {vagasLivres.map((vaga) => (
          <li key={vaga}>Vaga {vaga}</li>
        ))}
      </ul>
    </section>
  )
}