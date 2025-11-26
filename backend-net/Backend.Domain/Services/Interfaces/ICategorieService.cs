namespace Backend.Domain.Services.Interfaces;

using Backend.Domain.Entities;

public interface ICategorieService
{
    Task<Categorie> CreateCategorieServiceAsync(string name, string? Description, CancellationToken ct = default);

    Task<IReadOnlyList<Categorie>> ListAllCategories(CancellationToken ct = default);
}
