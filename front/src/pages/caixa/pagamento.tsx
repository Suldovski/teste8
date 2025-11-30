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

interface Fatura {
  id: number
  cliente: string
  placa: string
  totalPecas: number
  totalServicos: number
  totalGeral: number
  impostoPecas: number
  impostoServicos: number
  totalImpostos: number
  totalLiquido: number
}

function Pagamento() {
  const [ordens, setOrdens] = useState<OS[]>([])
  const [fatura, setFatura] = useState<Fatura | null>(null)
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    carregarOrdens()
  }, [])

  const carregarOrdens = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/os/lista')
      if (response.ok) {
        const data = await response.json()
        const filtradas = data.filter((os: OS) => os.status === 'Aprovado')
        setOrdens(filtradas)
      }
    } catch (error) {
      console.error('Erro ao carregar ordens:', error)
    }
  }

  const handleGerarNota = async (id: number) => {
    try {
      const response = await fetch(`http://localhost:5000/api/os/fatura/${id}`)
      
      if (response.ok) {
        const data = await response.json()
        setFatura(data)
        setMensagem('')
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
      <h2>Caixa - Pagamento e Nota Fiscal</h2>
      
      {!fatura ? (
        <>
          {ordens.length === 0 ? (
            <p>Nenhuma OS aprovada aguardando pagamento</p>
          ) : (
            <table border={1}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Placa</th>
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
                    <td>R$ {os.totalGeral.toFixed(2)}</td>
                    <td>
                      <button onClick={() => handleGerarNota(os.id)}>
                        Gerar Nota Fiscal
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      ) : (
        <div>
          <h3>NOTA FISCAL - CUPOM FISCAL</h3>
          <hr />
          <p><strong>OS Nº:</strong> {fatura.id}</p>
          <p><strong>Cliente:</strong> {fatura.cliente}</p>
          <p><strong>Placa:</strong> {fatura.placa}</p>
          <hr />
          <p><strong>Total Peças:</strong> R$ {fatura.totalPecas.toFixed(2)}</p>
          <p><strong>Total Serviços:</strong> R$ {fatura.totalServicos.toFixed(2)}</p>
          <p><strong>Total Bruto:</strong> R$ {fatura.totalGeral.toFixed(2)}</p>
          <hr />
          <p><strong>ICMS sobre Peças (18%):</strong> R$ {fatura.impostoPecas.toFixed(2)}</p>
          <p><strong>ISS sobre Serviços (5%):</strong> R$ {fatura.impostoServicos.toFixed(2)}</p>
          <p><strong>Total de Impostos Retidos:</strong> R$ {fatura.totalImpostos.toFixed(2)}</p>
          <hr />
          <p><strong>Total Líquido da Oficina:</strong> R$ {fatura.totalLiquido.toFixed(2)}</p>
          <p><strong>Total a Pagar (Cliente):</strong> R$ {fatura.totalGeral.toFixed(2)}</p>
          <hr />
          <button onClick={() => { setFatura(null); carregarOrdens(); }}>
            Voltar
          </button>
        </div>
      )}
      
      {mensagem && <p>{mensagem}</p>}
    </div>
  )
}

export default Pagamento
