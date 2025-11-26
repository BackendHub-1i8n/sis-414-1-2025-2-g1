namespace Backend.Domain.Services;

using Backend.Domain.Repositories;
using Backend.Domain.Common;
using Backend.Domain.Entities;
using Backend.Domain.Services.Interfaces;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Threading;

public class CategorieService(ICategorieRepository categorieRepository) : ICategorieService
{
    public async Task<Categorie> CreateCategorieServiceAsync(string name, string? description, CancellationToken ct = default)
    {
        var newCategorie = new Categorie { Name = name, Description = description };
        await categorieRepository.CreateCategorieAsync(newCategorie, ct);
        await categorieRepository.SaveCategorie(ct);
        return newCategorie;
    }

    public Task<IReadOnlyList<Categorie>> ListAllCategories(CancellationToken ct = default) => categorieRepository.GetAllCategoriesAsync(ct);
}
