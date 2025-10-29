using Backend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(b =>
        {
            b.ToTable("products");
            b.HasKey(p => p.Id);
            b.Property(p => p.Id).HasColumnName("id");
            b.Property(p => p.Name).HasColumnName("name").IsRequired().HasMaxLength(200);
            b.Property(p => p.Price).HasColumnName("price").HasPrecision(18, 2);
            b.Property(p => p.Active).HasColumnName("active").HasDefaultValue(true);
            b.Property(p => p.CreatedAt).HasColumnName("created_at").HasDefaultValueSql("now()");
            b.Property(p => p.UpdatedAt).HasColumnName("updated_at").HasDefaultValueSql("now()");
            b.HasIndex(p => p.Name);
        });
    }
}
