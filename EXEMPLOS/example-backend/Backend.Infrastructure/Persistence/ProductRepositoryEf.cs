using Backend.Domain.Entities;
using Backend.Domain.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

// -----------------------------------------------------------------------------
// ProductRepositoryEf
// Repositorio concreto para Product usando EF Core.
// - Patrón Repositorio: aísla acceso a datos de la capa de dominio.
// - Unidad de trabajo: NO guarda de inmediato; debes llamar a SaveChangesAsync().
// - Lecturas: usan AsNoTracking() para mejorar rendimiento en consultas GET.
// - Cancelación: todos los métodos aceptan CancellationToken.
// -----------------------------------------------------------------------------
public class ProductRepositoryEf : IProductRepository
{
    private readonly AppDbContext _db;

    // Inyecta el DbContext configurado en Startup/Program (AddDbContext).
    public ProductRepositoryEf(AppDbContext db) => _db = db;

    // -------------------------------------------------------------------------
    // InsertAsync
    // Agrega la entidad al Change Tracker para INSERT en la próxima llamada a
    // SaveChangesAsync(). No ejecuta INSERT en este momento.
    //
    // Uso típico:
    //   await repo.InsertAsync(product, ct);
    //   await repo.SaveChangesAsync(ct);
    // -------------------------------------------------------------------------
    public async Task<Product> InsertAsync(Product product, CancellationToken ct = default)
    {
        await _db.Products.AddAsync(product, ct); // adjunta en estado Added
        return product;                            // devuelve la entidad adjunta
    }

    // -------------------------------------------------------------------------
    // GetAllAsync
    // Devuelve todos los productos, ordenados por fecha de creación (desc).
    // AsNoTracking(): evita que EF haga seguimiento -> mejor performance en lecturas.
    // Ideal para listados/paginación (agregar Take/Skip si se requiere).
    // -------------------------------------------------------------------------
    public async Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
        => await _db.Products
            .AsNoTracking()                       // solo lectura
            .OrderByDescending(p => p.CreatedAt)  // los más recientes primero
            .ToListAsync(ct);

    // -------------------------------------------------------------------------
    // GetByIdAsync
    // Busca por Id en modo solo lectura (AsNoTracking).
    // Si luego vas a MODIFICAR la entidad, recupérala SIN AsNoTracking o adjúntala:
    //   _db.Attach(entity); _db.Entry(entity).State = EntityState.Modified;
    // -------------------------------------------------------------------------
    public Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default)
        => _db.Products
            .AsNoTracking()                       // solo lectura
            .FirstOrDefaultAsync(p => p.Id == id, ct);

    // -------------------------------------------------------------------------
    // DeleteByIdAsync
    // Intenta localizar la entidad con tracking y marcarla para eliminación.
    // No ejecuta DELETE inmediato; requiere SaveChangesAsync().
    // Retorna true si la encontró y marcó para borrar; false si no existe.
    // -------------------------------------------------------------------------
    public async Task<bool> DeleteByIdAsync(Guid id, CancellationToken ct = default)
    {
        // Usamos tracking (sin AsNoTracking) para poder eliminarla del contexto.
        var tracked = await _db.Products.FirstOrDefaultAsync(p => p.Id == id, ct);
        if (tracked is null) return false;

        _db.Products.Remove(tracked); // estado Deleted
        return true;
    }

    // -------------------------------------------------------------------------
    // SaveChangesAsync
    // Confirma en la base de datos todos los cambios pendientes (INSERT/UPDATE/DELETE).
    // Debe orquestarse desde la capa de aplicación/servicio para agrupar operaciones.
    // Devuelve la cantidad de filas afectadas.
    // -------------------------------------------------------------------------
    public Task<int> SaveChangesAsync(CancellationToken ct = default)
        => _db.SaveChangesAsync(ct);
}
