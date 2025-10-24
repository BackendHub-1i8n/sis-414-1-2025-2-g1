namespace Backend.Domain.Services.Interfaces;

using Backend.Domain.Entities;
public interface IProductService// que hace servicio
{
    Task<IReadOnlyList<Product>> GetAllAsyncLiger(CancellationToken ct = default);

    Task<Product> CreateServiceBladeProductAsync(Product product, CancellationToken ct = default);
}
