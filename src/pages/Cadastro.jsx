import React from 'react'

export default function Cadastro({ aoSalvar, vagasLivres }) {
  
  function enviarFormulario(evento) {
  evento.preventDefault()

  const dados = new FormData(evento.currentTarget)
  const reserva = Object.fromEntries(dados)

  console.log('Dados da reserva:', reserva)
  aoSalvar(reserva)
  window.alert('Cadastro realizado com sucesso!')
}
    return (
    <section>
      <h2>Nova reserva</h2>

      <form onSubmit={enviarFormulario}>
        <div>
          <label htmlFor="placa">Placa do veículo</label>
          <input id="placa" name="placa" type="text" required />
        </div>

        <div>
          <label htmlFor="proprietario">Nome do proprietário</label>
          <input id="proprietario" name="proprietario" type="text" required />
        </div>

        <div>
          <label htmlFor="apartamento">Número do apartamento</label>
          <input id="apartamento" name="apartamento" type="text" required />
        </div>
        
        <div>
            <label htmlFor="bloco">Bloco do apartamento</label>
            <input id="bloco" name="bloco" type="text" required />
        </div>

        <div>
            <label htmlFor="modelo">Modelo do veículo</label>
            <input id="modelo" name="modelo" type="text" required />
        </div>

        <div>
            <label htmlFor="cor">Cor do veículo</label>
            <input id="cor" name="cor" type="text" required />
        </div>

        <div>
            <label htmlFor="vaga">Número da vaga</label>
            <select id="vaga" name="vaga" defaultValue="" required>
            <option value="">Selecione uma vaga</option>
         {vagasLivres.map((vaga) => (
            <option key={vaga} value={vaga}>Vaga {vaga}</option>
         ))}
         
        </select>
        </div>

        <button type="submit">Salvar</button>
        
      </form>
    </section>
  )
}