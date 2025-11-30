import { useState } from 'react'

function AbrirOS() {
  const [cliente, setCliente] = useState('')
  const [placa, setPlaca] = useState('')
  const [mensagem, setMensagem] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('http://localhost:5000/api/os/abrir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cliente, placa })
      })
      
      if (response.ok) {
        const data = await response.json()
        setMensagem(`OS #${data.id} criada com sucesso!`)
        setCliente('')
        setPlaca('')
      } else {
        setMensagem('Erro ao criar OS')
      }
    } catch (error) {
      setMensagem('Erro de conexão com a API')
    }
  }

  return (
    <div>
      <h2>Recepção - Abertura de Ordem de Serviço</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Nome do Cliente:
            <br />
            <input 
              type="text" 
              value={cliente} 
              onChange={(e) => setCliente(e.target.value)}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Placa do Veículo:
            <br />
            <input 
              type="text" 
              value={placa} 
              onChange={(e) => setPlaca(e.target.value)}
              required
            />
          </label>
        </p>
        <p>
          <button type="submit">Abrir OS</button>
        </p>
      </form>
      {mensagem && <p>{mensagem}</p>}
    </div>
  )
}

export default AbrirOS
