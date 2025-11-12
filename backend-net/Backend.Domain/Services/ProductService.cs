namespace Backend.Domain.Services;

using Backend.Domain.Repositories;
using Backend.Domain.Common;
using Backend.Domain.Entities;
using Backend.Domain.Services.Interfaces;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public sealed class ProductService : IProductService //como se hace (servicio)
{
    private readonly ICurrentUser currentUser;
    private readonly IProductRepository repositoryProduct;
    private readonly ICategorieRepository categorieRepository;

    public ProductService(ICurrentUser currentUser, IProductRepository repositoryProduct, ICategorieRepository categorieRepository)
    {
        this.currentUser = currentUser;
        this.repositoryProduct = repositoryProduct;
        this.categorieRepository = categorieRepository;
    }
    public async Task<Product> CreateProductServiceAsync(string name, decimal price, Guid categorieId, CancellationToken ct = default)
    {
        var checkExistCategorie = await categorieRepository.CheckExistCategorieById(categorieId);
        if (!checkExistCategorie)
        {
            throw new ArgumentException("Categoria no existe", nameof(categorieId));
        }
        // if (string.IsNullOrWhiteSpace(name))
        // {
        //     throw new ArgumentException("Name is Null or exist white space, is required");
        // }
        // if (price < 0)
        // {
        //     throw new ArgumentException("Price gte >= 0");
        // }

        Console.WriteLine(name);
        Console.WriteLine(price);
        Console.WriteLine(currentUser.UserId);
        var newProduct = new Product { Name = name.Trim(), Price = price, CategoryId = categorieId, UserId = Guid.Parse(currentUser.UserId!) };
        await repositoryProduct.CreateProductAsync(newProduct, ct);
        await repositoryProduct.SaveChangesProductAsync(ct);
        return newProduct;
    }

    public Task<IReadOnlyList<Product>> ListAllProducts(CancellationToken ct = default) => repositoryProduct.GetAllProducsAsync(ct);

    public async Task<Product?> GetByIdProductAsync(Guid id, CancellationToken ct = default)
    {
        var getProduct = await repositoryProduct.GetByIdProductAsync(id, ct);
        if (getProduct is null) throw new NotFoundException("El producto no existe");
        return getProduct;
    }

    public async Task<Product> UpdateCompleteProductAsync(Guid id, string name, decimal price, CancellationToken ct = default)
    {
        var getProduct = await repositoryProduct.GetByIdProductAsync(id, ct);
        if (getProduct is null) throw new NotFoundException("El producto no existe");
        getProduct.Name = name;
        getProduct.Price = price;
        getProduct.UpdatedAt = DateTime.UtcNow;
        await repositoryProduct.UpdateCompleteProductAsync(getProduct, ct);
        return getProduct;
    }

    public async Task<Product> UpdatePriceProductAsync(Guid id, decimal price, CancellationToken ct = default)
    {
        var getProduct = await repositoryProduct.GetByIdProductAsync(id, ct);
        if (getProduct is null) throw new NotFoundException("El producto no existe");
        getProduct.Price = price;
        getProduct.UpdatedAt = DateTime.UtcNow;
        await repositoryProduct.UpdatePriceProductAsync(getProduct, ct);
        return getProduct;

    }

    public async Task<Product> DeleteProductLogicAsync(Guid id, CancellationToken ct = default)
    {
        var getProduct = await repositoryProduct.GetByIdProductAsync(id, ct);
        if (getProduct is null) throw new NotFoundException("El producto no existe");
        getProduct.Active = false;
        await repositoryProduct.DeleteProductAsync(getProduct, ct);
        return getProduct;
    }
}
