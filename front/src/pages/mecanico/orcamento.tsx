import { useState, useEffect } from 'react'

interface OS {
  id: number
  cliente: string
  placa: string
  totalPecas: number
  totalServicos: number
  totalGeral: number
  status: string
}

function Orcamento() {
  const [ordens, setOrdens] = useState<OS[]>([])
  const [osSelecionada, setOsSelecionada] = useState<number | null>(null)
  const [tipo, setTipo] = useState('Peca')
  const [nomeItem, setNomeItem] = useState('')
  const [valor, setValor] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    carregarOrdens()
  }, [])

  const carregarOrdens = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/os/lista')
      if (response.ok) {
        const data = await response.json()
        const filtradas = data.filter((os: OS) => 
          os.status === 'Aberta' || os.status === 'Em Orçamento'
        )
        setOrdens(filtradas)
      }
    } catch (error) {
      console.error('Erro ao carregar ordens:', error)
    }
  }

  const handleAdicionarItem = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!osSelecionada) {
      setMensagem('Selecione uma OS primeiro')
      return
    }

    try {
      const response = await fetch(`http://localhost:5000/api/os/lancamento/${osSelecionada}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo, nomeItem, valor: parseFloat(valor) })
      })
      
      if (response.ok) {
        const data = await response.json()
        setMensagem(`Item "${nomeItem}" adicionado! Novo total: R$ ${data.totalGeral.toFixed(2)}`)
        setNomeItem('')
        setValor('')
        await carregarOrdens()
      } else {
        const erro = await response.text()
        setMensagem(`Erro: ${erro}`)
      }
    } catch (error) {
      setMensagem('Erro de conexão com a API')
    }
  }

  const osAtual = ordens.find(os => os.id === osSelecionada)

  return (
    <div>
      <h2>Mecânico - Lançamento de Orçamento</h2>
      
      <h3>Ordens de Serviço Disponíveis</h3>
      {ordens.length === 0 ? (
        <p>Nenhuma OS aberta no momento</p>
      ) : (
        <table border={1}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Placa</th>
              <th>Total Peças</th>
              <th>Total Serviços</th>
              <th>Total Geral</th>
              <th>Status</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {ordens.map(os => (
              <tr key={os.id} style={osSelecionada === os.id ? {backgroundColor: '#ffff99'} : {}}>
                <td>{os.id}</td>
                <td>{os.cliente}</td>
                <td>{os.placa}</td>
                <td>R$ {os.totalPecas.toFixed(2)}</td>
                <td>R$ {os.totalServicos.toFixed(2)}</td>
                <td>R$ {os.totalGeral.toFixed(2)}</td>
                <td>{os.status}</td>
                <td>
                  <button onClick={() => setOsSelecionada(os.id)}>
                    {osSelecionada === os.id ? 'Selecionada' : 'Selecionar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {osSelecionada && (
        <div>
          <h3>Adicionar Item na OS #{osSelecionada}</h3>
          {osAtual && (
            <p>Cliente: {osAtual.cliente} | Placa: {osAtual.placa} | Total Atual: R$ {osAtual.totalGeral.toFixed(2)}</p>
          )}
          
          <form onSubmit={handleAdicionarItem}>
            <p>
              <label>
                Tipo:
                <br />
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                  <option value="Peca">Peça</option>
                  <option value="Servico">Serviço</option>
                </select>
              </label>
            </p>
            <p>
              <label>
                Nome do Item:
                <br />
                <input 
                  type="text" 
                  value={nomeItem} 
                  onChange={(e) => setNomeItem(e.target.value)}
                  required
                />
              </label>
            </p>
            <p>
              <label>
                Valor:
                <br />
                <input 
                  type="number" 
                  step="0.01"
                  value={valor} 
                  onChange={(e) => setValor(e.target.value)}
                  required
                />
              </label>
            </p>
            <p>
              <button type="submit">Adicionar Item</button>
              <button type="button" onClick={() => setOsSelecionada(null)}>Cancelar</button>
            </p>
          </form>
        </div>
      )}
      
      {mensagem && <p>{mensagem}</p>}
    </div>
  )
}

export default Orcamento
