namespace Backend.Domain.Services;
using Backend.Domain.Entities;

public interface IProductService
{
    Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default);
}
