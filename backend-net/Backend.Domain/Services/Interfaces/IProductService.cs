namespace Backend.Domain.Services.Interfaces;

using Backend.Domain.Entities;
public interface IProductService// que hace servicio
{
    Task<Product> CreateProductServiceAsync(string name, decimal price, CancellationToken ct = default);
}
