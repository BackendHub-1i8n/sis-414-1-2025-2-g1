namespace Backend.Domain.Repositories;

using Backend.Domain.Entities;
public interface IProductRepository//que hace el repositorio
{
    Task<IReadOnlyList<Product>> GetAllAsyncBlade(CancellationToken ct = default);
    Task<Product> CreateBladeFigueroaProductAsync(Product product, CancellationToken ct = default);
}
