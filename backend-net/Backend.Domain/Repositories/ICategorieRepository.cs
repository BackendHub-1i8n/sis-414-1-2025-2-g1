namespace Backend.Domain.Repositories;

using Backend.Domain.Entities;

public interface ICategorieRepository
{
    Task<Categorie> CreateCategorieAsync(Categorie categorie, CancellationToken ct = default);

    Task<int> SaveCategorie(CancellationToken ct = default);
}
