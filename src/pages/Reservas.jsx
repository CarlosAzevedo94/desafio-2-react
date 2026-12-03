import React from 'react'

export default function Reservas({ reservas, aoRemover }) {
  return (
    <section>
      <h2>Reservas cadastradas</h2>

      {reservas.length === 0 ? (
        <p>Nenhuma reserva cadastrada.</p>
      ) : (
        <div className="tabela-scroll" tabIndex={0} role="region" aria-label="Tabela de reservas">
        <table>
  <thead>
    <tr>
      <th scope="col">Vaga</th>
      <th scope="col">Placa</th>
      <th scope="col">Proprietário</th>
      <th scope="col">Apartamento</th>
      <th scope="col">Bloco</th>
      <th scope="col">Modelo</th>
      <th scope="col">Cor</th>
      <th scope="col">Ações</th>
    </tr>
  </thead>

  <tbody>
    {reservas.map((reserva) => (
      <tr key={reserva.id}>
        <td>{reserva.vaga}</td>
        <td>{reserva.placa}</td>
        <td>{reserva.proprietario}</td>
        <td>{reserva.apartamento}</td>
        <td>{reserva.bloco}</td>
        <td>{reserva.modelo}</td>
        <td>{reserva.cor}</td>
        <td>
          <button type="button" onClick={() => aoRemover(reserva.id)}>
            Remover
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
</div>
      )}
    </section>
  )
}