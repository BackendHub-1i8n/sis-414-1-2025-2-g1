using Backend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    //TABLA PRODUCTO
    public DbSet<Product> Products => Set<Product>();
    // TABLA CATEGORIA

    public DbSet<Categorie> Categories => Set<Categorie>();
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

            // FK (Foreign Key) category
            b.Property(p => p.CategoryId).HasColumnName("category_id");
            b.HasOne(p => p.Category)
             .WithMany(c => c.Products)
             .HasForeignKey(p => p.CategoryId)
             .OnDelete(DeleteBehavior.Restrict);
        });


        modelBuilder.Entity<Categorie>(b =>
        {
            b.ToTable("categories");
            b.HasKey(p => p.Id);
            b.Property(p => p.Id).HasColumnName("id");
            b.Property(p => p.Name).HasColumnName("name").IsRequired().HasMaxLength(200);
            b.Property(p => p.Description).HasColumnName("description").HasMaxLength(300);
            b.Property(p => p.CreatedAt).HasColumnName("created_at").HasDefaultValueSql("now()");
            b.Property(p => p.UpdatedAt).HasColumnName("updated_at").HasDefaultValueSql("now()");
            b.HasIndex(p => p.Name);
        });
    }
}
