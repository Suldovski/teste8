# Gestão de Oficina Mecânica - API

**Desenvolvido por:** Luan Suldovski

## Tecnologias
- .NET 8 Minimal API
- Entity Framework Core 8
- SQLite

## Executar
```bash
dotnet run
```

API disponível em: `http://localhost:5000`

## Endpoints

### POST /api/os/abrir
Abertura de Ordem de Serviço

### PATCH /api/os/lancamento/{id}
Lançamento de peças e serviços

### PATCH /api/os/aprovar/{id}
Aprovação do estoque

### GET /api/os/fatura/{id}
Fechamento fiscal com cálculo de impostos

### GET /api/os
Listar todas as OS

### GET /api/os/{id}
Buscar OS por ID
