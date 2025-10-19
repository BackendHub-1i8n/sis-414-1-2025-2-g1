namespace Backend.Infrastructure.Persistence.InMemory;

using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Backend.Domain.Entities;
using Backend.Domain.Repositories;

public class InMemoryProductRepository : IProductRepository // como se hace el repositorio
{
    private static readonly List<Product> _items = [
        new () { Name="Laptop", Price=1500},
        new () { Name="Mouse", Price=25},
        new () { Name="Teclado", Price=45},
    ];

    //public Task<IReadOnlyList<Product>> GetAllAsyncBlade(CancellationToken ct = default) => Task.FromResult<IReadOnlyList<Product>>(_items);
    public Task<IReadOnlyList<Product>> GetAllAsyncBlade(CancellationToken ct = default)
    {
        return Task.FromResult<IReadOnlyList<Product>>(_items);
    }
}
