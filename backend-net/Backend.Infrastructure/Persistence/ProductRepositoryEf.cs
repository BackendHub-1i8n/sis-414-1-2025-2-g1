namespace Backend.Infrastructure.Persistence;

using System.Threading;
using System.Threading.Tasks;
using Backend.Domain.Entities;
using Backend.Domain.Repositories;
using Microsoft.EntityFrameworkCore;

public class ProductRepositoryEf : IProductRepository
{
    private readonly AppDbContext database;

    public ProductRepositoryEf(AppDbContext db) => database = db;
    public async Task<Product> CreateProductAsync(Product product, CancellationToken ct = default)
    {
        Console.WriteLine("///////");
        Console.WriteLine(product.Name);
        Console.WriteLine(product.Price);
        Console.WriteLine("///////");
        await database.AddAsync(product, ct);
        return product;
    }

    public Task<int> SaveChangesProductAsync(CancellationToken ct)
    {
        return database.SaveChangesAsync(ct);
    }
}
