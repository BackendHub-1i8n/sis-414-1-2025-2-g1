using Backend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

// DbContext: unidad de trabajo de EF Core, administra el ciclo de vida y el seguimiento de entidades
public class AppDbContext : DbContext
{
    // Constructor: recibe opciones configuradas (cadena de conexion, proveedor, etc.)
    // - options: las inyecta el contenedor en Program.cs (UseNpgsql, UseSqlServer, etc.)
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    // DbSet: representa la tabla/logical set de Product
    // - expresion => Set<Product>() evita campo respaldado y usa el set del contexto
    public DbSet<Product> Products => Set<Product>();

    // Configuracion del modelo via Fluent API
    // - OnModelCreating: punto central para mapear entidades a tablas/columnas e indices
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(b =>
        {
            // Tabla fisica: products (snake_case)
            b.ToTable("products");

            // Clave primaria
            b.HasKey(p => p.Id);

            // Mapeo de columnas con nombres explicitos
            b.Property(p => p.Id).HasColumnName("id");

            // Name: requerido y con longitud maxima
            b.Property(p => p.Name)
             .HasColumnName("name")
             .IsRequired()
             .HasMaxLength(200);

            // Price: precision decimal adecuada para dinero
            // - 18,2 es un estandar comun (hasta 16 enteros y 2 decimales)
            b.Property(p => p.Price)
             .HasColumnName("price")
             .HasPrecision(18, 2);

            // CreatedAt: fecha de creacion con valor por defecto en BD
            // - now() es funcion de Postgres; si cambias de proveedor ajusta esta expresion
            // - nota: si la app setea DateTime.UtcNow y la BD tambien pone now(), prevalece el valor enviado por la app
            b.Property(p => p.CreatedAt)
             .HasColumnName("created_at")
             .HasDefaultValueSql("now()");

            // Indice por nombre para acelerar busquedas por Name
            // - considera Unique si el dominio requiere nombres unicos
            b.HasIndex(p => p.Name);
        });
    }
}
