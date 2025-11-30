import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import AbrirOS from './pages/recepcao/abrir'
import Orcamento from './pages/mecanico/orcamento'
import Conferencia from './pages/estoque/conferencia'
import Pagamento from './pages/caixa/pagamento'

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Sistema de Gestão de Oficina Mecânica</h1>
        <nav>
          <ul>
            <li><Link to="/recepcao/abrir">Recepção - Abrir OS</Link></li>
            <li><Link to="/mecanico/orcamento">Mecânico - Orçamento</Link></li>
            <li><Link to="/estoque/conferencia">Estoque - Conferência</Link></li>
            <li><Link to="/caixa/pagamento">Caixa - Pagamento</Link></li>
          </ul>
        </nav>
        <hr />
        <Routes>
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
