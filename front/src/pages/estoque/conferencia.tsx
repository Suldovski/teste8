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

function Conferencia() {
  const [ordens, setOrdens] = useState<OS[]>([])
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    carregarOrdens()
  }, [])

  const carregarOrdens = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/os/lista')
      if (response.ok) {
        const data = await response.json()
        const filtradas = data.filter((os: OS) => os.status === 'Em Orçamento')
        setOrdens(filtradas)
      }
    } catch (error) {
      console.error('Erro ao carregar ordens:', error)
    }
  }

  const handleAprovar = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:5000/api/os/aprovar/${id}`, {
        method: 'PATCH'
      })
      
      if (response.ok) {
        setMensagem(`OS #${id} aprovada com sucesso!`)
        carregarOrdens()
      } else {
        const erro = await response.text()
        setMensagem(`Erro: ${erro}`)
      }
    } catch (error) {
      setMensagem('Erro de conexão com a API')
    }
  }

  return (
    <div>
      <h2>Estoque - Conferência de Peças</h2>
      
      {ordens.length === 0 ? (
        <p>Nenhuma OS aguardando conferência</p>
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
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {ordens.map(os => (
              <tr key={os.id}>
                <td>{os.id}</td>
                <td>{os.cliente}</td>
                <td>{os.placa}</td>
                <td>R$ {os.totalPecas.toFixed(2)}</td>
                <td>R$ {os.totalServicos.toFixed(2)}</td>
                <td>R$ {os.totalGeral.toFixed(2)}</td>
                <td>
                  <button onClick={() => handleAprovar(os.id)}>
                    Liberar Veículo
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
      {mensagem && <p>{mensagem}</p>}
    </div>
  )
}

export default Conferencia
