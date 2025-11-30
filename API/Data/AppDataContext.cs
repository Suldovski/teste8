using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class AppDataContext : DbContext
{
    public DbSet<OrdemServico> OrdensServico { get; set; }
    public DbSet<ItemLancado> ItensLancados { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=LuanSuldovski.db");
    }
}
