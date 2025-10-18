using Backend.Domain.Entities;

namespace Backend.Domain.Repositories
{
    public interface IProductRepository
    {
        Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default);
    }
}




