namespace Backend.Infrastructure.Persistence;

using System;
using System.Collections.Generic;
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
        await database.AddAsync(product, ct);
        return product;
    }

    public async Task<IReadOnlyList<Product>> GetAllProducsAsync(CancellationToken ct = default)
    {
        return await database.Products.AsNoTracking().ToListAsync(ct);
    }

    public Task<int> SaveChangesProductAsync(CancellationToken ct)
    {
        return database.SaveChangesAsync(ct);
    }

    public async Task<Product?> GetByIdProductAsync(Guid id, CancellationToken ct = default)
    {
        return await database.Products.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id, ct);
    }
}
