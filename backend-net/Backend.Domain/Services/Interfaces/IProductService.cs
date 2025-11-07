namespace Backend.Domain.Services.Interfaces;

using Backend.Domain.Entities;
public interface IProductService// que hace servicio
{
    Task<Product> CreateProductServiceAsync(string name, decimal price, Guid categorieId, CancellationToken ct = default);

    Task<IReadOnlyList<Product>> ListAllProducts(CancellationToken ct = default);

    Task<Product?> GetByIdProductAsync(Guid id, CancellationToken ct = default);

    Task<Product> UpdateCompleteProductAsync(Guid id, string name, decimal price, CancellationToken ct = default);

    Task<Product> UpdatePriceProductAsync(Guid id, decimal price, CancellationToken ct = default);

    Task<Product> DeleteProductLogicAsync(Guid id, CancellationToken ct = default);
}

