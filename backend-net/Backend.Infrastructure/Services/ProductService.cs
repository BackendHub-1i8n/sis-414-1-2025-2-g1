namespace Backend.Infrastructure.Services;

using Backend.Domain.Services;
using Backend.Domain.Repositories;
using Backend.Domain.Entities;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public sealed class ProductService(IProductRepository repo) : IProductService
{
    public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default) => repo.GetAllAsync(ct);
    // public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
    // {
    //     return repo.GetAllAsync(ct);
    // }
}
