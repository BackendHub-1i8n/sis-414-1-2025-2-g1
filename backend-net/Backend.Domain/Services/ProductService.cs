namespace Backend.Domain.Services;

using Backend.Domain.Repositories;
using Backend.Domain.Entities;
using Backend.Domain.Services.Interfaces;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public sealed class ProductService(IProductRepository repositotyProduct) : IProductService //como se hace el servicio
{
    // public Task<IReadOnlyList<Product>> GetAllAsyncLiger(CancellationToken ct = default) => repositotyProduct.GetAllAsyncBlade(ct);
    public Task<IReadOnlyList<Product>> GetAllAsyncLiger(CancellationToken ct = default)
    {
        return repositotyProduct.GetAllAsyncBlade(ct);
    }

    public Task<Product> CreateServiceBladeProductAsync(Product product, CancellationToken ct = default)
    {
        return repositotyProduct.CreateBladeFigueroaProductAsync(product, ct);
    }

}
