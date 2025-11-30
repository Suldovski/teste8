import { BrowserRouter, Route, Routes, Link, Navigate } from 'react-router-dom'
import AbrirOS from './pages/recepcao/abrir'
import Orcamento from './pages/mecanico/orcamento'
import Conferencia from './pages/estoque/conferencia'
import Pagamento from './pages/caixa/pagamento'

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Sistema de Gestão de Oficina Mecânica</h1>
        <h3>Fluxo: Recepção → Mecânico → Estoque → Caixa</h3>
        <nav>
          <ul>
            <li><Link to="/recepcao/abrir">1. Recepção - Abrir OS</Link></li>
            <li><Link to="/mecanico/orcamento">2. Mecânico - Orçamento</Link></li>
            <li><Link to="/estoque/conferencia">3. Estoque - Conferência</Link></li>
            <li><Link to="/caixa/pagamento">4. Caixa - Pagamento</Link></li>
          </ul>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<Navigate to="/recepcao/abrir" replace />} />
          <Route path="/recepcao/abrir" element={<AbrirOS />} />
          <Route path="/mecanico/orcamento" element={<Orcamento />} />
          <Route path="/estoque/conferencia" element={<Conferencia />} />
          <Route path="/caixa/pagamento" element={<Pagamento />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
