namespace Backend.Domain.Repositories;

using Backend.Domain.Entities;
public interface IProductRepository//que hace el repositorio
{
    Task<Product> CreateProductAsync(Product product, CancellationToken ct = default);

    Task<IReadOnlyList<Product>> GetAllProducsAsync(CancellationToken ct = default);

    Task<Product?> GetByIdProductAsync(Guid id, CancellationToken ct = default);
    
    Task<int> SaveChangesProductAsync(CancellationToken ct);
}
