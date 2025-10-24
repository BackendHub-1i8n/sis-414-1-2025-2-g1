namespace Backend.Domain.Repositories;

using Backend.Domain.Entities;
public interface IProductRepository//que hace el repositorio
{
    Task<Product> CreateProductAsync(Product product, CancellationToken ct = default);
    Task<int> SaveChangesProductAsync(CancellationToken ct);
}
