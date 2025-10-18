namespace Backend.Infrastructure.Persistence.InMemory;

using Backend.Domain.Repositories;
using Backend.Domain.Entities;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public sealed class InMemoryProductRepository : IProductRepository
{
    private static readonly List<Product> _items = [
        new() {Name = "Laptop", Price=134},
        new() {Name = "Mouse", Price=134},
        new() {Name = "Mouse", Price=134},
    ];

    //public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default) => Task.FromResult<IReadOnlyList<Product>>(_items);
    public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
    {
        return Task.FromResult<IReadOnlyList<Product>>(_items);
    }
}

