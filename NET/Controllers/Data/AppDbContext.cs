using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
  public DbSet<Employee> Employee { get; set; }
  public DbSet<Department> Department { get; set; }

  protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
  {
    optionsBuilder.UseSqlite("Data Source='database.sqlite'");
    optionsBuilder.LogTo(Console.WriteLine);
    base.OnConfiguring(optionsBuilder);
  }
}
