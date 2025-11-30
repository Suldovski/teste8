using API.Data;
using API.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Configuração CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Configuração DbContext
builder.Services.AddDbContext<AppDataContext>();

var app = builder.Build();

app.UseCors("AllowAll");

// Variável global para controle de estoque de pneus
var pneusVendidos = 0;

// POST /api/os/abrir - Abertura de OS
app.MapPost("/api/os/abrir", async (AppDataContext context, OrdemServico os) =>
{
    os.TotalPecas = 0;
    os.TotalServicos = 0;
    os.TotalGeral = 0;
    os.Impostos = 0;
    os.Status = "Aberta";
    
    context.OrdensServico.Add(os);
    await context.SaveChangesAsync();
    
    return Results.Created($"/api/os/{os.Id}", os);
});

// PATCH /api/os/lancamento/{id} - Lançamento de Itens
app.MapPatch("/api/os/lancamento/{id}", async (AppDataContext context, int id, LancamentoRequest request) =>
{
    var os = await context.OrdensServico.FindAsync(id);
    
    if (os == null)
        return Results.NotFound("Ordem de Serviço não encontrada");
    
    // Validação de estoque de pneus
    if (request.Tipo == "Peca" && request.NomeItem.ToLower().Contains("pneu"))
    {
        if (pneusVendidos >= 4)
            return Results.BadRequest("Sem estoque");
        pneusVendidos++;
    }
    
    // Atualização dos totais
    if (request.Tipo == "Peca")
    {
        os.TotalPecas += request.Valor;
    }
    else if (request.Tipo == "Servico")
    {
        os.TotalServicos += request.Valor;
    }
    
    os.TotalGeral = os.TotalPecas + os.TotalServicos;
    os.Status = "Em Orçamento";
    
    await context.SaveChangesAsync();
    
    return Results.Ok(os);
});

// PATCH /api/os/aprovar/{id} - Aprovação do Estoque
app.MapPatch("/api/os/aprovar/{id}", async (AppDataContext context, int id) =>
{
    var os = await context.OrdensServico.FindAsync(id);
    
    if (os == null)
        return Results.NotFound("Ordem de Serviço não encontrada");
    
    if (os.Status != "Em Orçamento")
        return Results.BadRequest("Ordem de Serviço deve estar em orçamento para ser aprovada");
    
    os.Status = "Aprovado";
    await context.SaveChangesAsync();
    
    return Results.Ok(os);
});

// GET /api/os/fatura/{id} - Fechamento Fiscal
app.MapGet("/api/os/fatura/{id}", async (AppDataContext context, int id) =>
{
    var os = await context.OrdensServico.FindAsync(id);
    
    if (os == null)
        return Results.NotFound("Ordem de Serviço não encontrada");
    
    // Cálculo dos impostos
    var impostoPecas = os.TotalPecas * 0.18; // ICMS 18%
    var impostoServicos = os.TotalServicos * 0.05; // ISS 5%
    var totalImpostos = impostoPecas + impostoServicos;
    var totalLiquido = os.TotalGeral - totalImpostos;
    
    os.Impostos = totalImpostos;
    os.Status = "Finalizado";
    await context.SaveChangesAsync();
    
    var fatura = new
    {
        os.Id,
        os.Cliente,
        os.Placa,
        TotalPecas = os.TotalPecas,
        TotalServicos = os.TotalServicos,
        ImpostoPecas = impostoPecas,
        ImpostoServicos = impostoServicos,
        TotalImpostos = totalImpostos,
        TotalLiquido = totalLiquido,
        TotalGeral = os.TotalGeral,
        os.Status
    };
    
    return Results.Ok(fatura);
});

// GET /api/os - Listar todas as OS
app.MapGet("/api/os", async (AppDataContext context) =>
{
    var ordensServico = await context.OrdensServico.ToListAsync();
    return Results.Ok(ordensServico);
});

// GET /api/os/{id} - Buscar OS por ID
app.MapGet("/api/os/{id}", async (AppDataContext context, int id) =>
{
    var os = await context.OrdensServico.FindAsync(id);
    
    if (os == null)
        return Results.NotFound("Ordem de Serviço não encontrada");
    
    return Results.Ok(os);
});

app.Run("http://localhost:5000");

// Classe para receber o body do lançamento
public class LancamentoRequest
{
    public string Tipo { get; set; } = string.Empty;
    public string NomeItem { get; set; } = string.Empty;
    public double Valor { get; set; }
}
