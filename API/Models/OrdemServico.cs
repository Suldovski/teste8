namespace API.Models;

public class OrdemServico
{
    public int Id { get; set; }
    public string Cliente { get; set; } = string.Empty;
    public string Placa { get; set; } = string.Empty;
    public double TotalPecas { get; set; } = 0;
    public double TotalServicos { get; set; } = 0;
    public double TotalGeral { get; set; } = 0;
    public double Impostos { get; set; } = 0;
    public string Status { get; set; } = "Aberta";
}
