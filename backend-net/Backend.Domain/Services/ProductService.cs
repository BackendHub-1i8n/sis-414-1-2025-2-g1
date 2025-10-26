namespace Backend.Domain.Services;

using Backend.Domain.Repositories;
using Backend.Domain.Entities;
using Backend.Domain.Services.Interfaces;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public sealed class ProductService(IProductRepository repositoryProduct) : IProductService //como se hace (servicio)
{
    public async Task<Product> CreateProductServiceAsync(string name, decimal price, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("Name is Null or exist white space, is required");
        }
        if (price < 0)
        {
            throw new ArgumentException("Price gte >= 0");
        }

        Console.WriteLine(name);
        Console.WriteLine(price);
        var newProduct = new Product { Name = name.Trim(), Price = price };
        await repositoryProduct.CreateProductAsync(newProduct, ct);
        await repositoryProduct.SaveChangesProductAsync(ct);
        return newProduct;
    }

    public Task<IReadOnlyList<Product>> ListAllProducts(CancellationToken ct = default) => repositoryProduct.GetAllProducsAsync(ct);

    public Task<Product?> GetByIdProductAsync(Guid id, CancellationToken ct = default)
    {
        return repositoryProduct.GetByIdProductAsync(id, ct);
    }
}
