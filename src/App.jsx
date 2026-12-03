import React from 'react'
import { HashRouter, NavLink, Route, Routes } from 'react-router'
import Cadastro from './pages/Cadastro.jsx'
import Reservas from './pages/Reservas.jsx'
import Vagas from './pages/Vagas.jsx'
import useReservas from './hooks/useReservas.js'

export default function App() {
  
  const { reservas, vagasLivres, salvarReserva, removerReserva } = useReservas()

  return (
    <HashRouter>
      <header>
        <h1>Controle de estacionamento</h1>
        <nav aria-label="Menu principal">
          <ul>
            <li><NavLink to="/" end>Reservas</NavLink></li>
            <li><NavLink to="/cadastro">Nova reserva</NavLink></li>
            <li><NavLink to="/vagas">Vagas disponíveis</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Reservas reservas={reservas} aoRemover={removerReserva} />}/>
          <Route path="/cadastro" element={<Cadastro aoSalvar={salvarReserva} vagasLivres={vagasLivres} />}/>
          <Route path="/vagas" element={<Vagas vagasLivres={vagasLivres} />} />
        </Routes>
      </main>
    </HashRouter>
  )
}