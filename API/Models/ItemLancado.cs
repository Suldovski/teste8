namespace API.Models;

public class ItemLancado
{
    public int Id { get; set; }
    public int OrdemServicoId { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string NomeItem { get; set; } = string.Empty;
    public double Valor { get; set; }
}
