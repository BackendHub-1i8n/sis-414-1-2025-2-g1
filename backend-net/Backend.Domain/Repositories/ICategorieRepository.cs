namespace Backend.Domain.Repositories;

using Backend.Domain.Entities;

public interface ICategorieRepository
{
    Task<bool> CheckExistCategorieById(Guid categorieId, CancellationToken ct = default);
    Task<IReadOnlyList<Categorie>> GetAllCategoriesAsync(CancellationToken ct = default);
    Task<Categorie> CreateCategorieAsync(Categorie categorie, CancellationToken ct = default);

    Task<int> SaveCategorie(CancellationToken ct = default);
}
