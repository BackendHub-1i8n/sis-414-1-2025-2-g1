namespace Backend.Infrastructure.Persistence;

using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Backend.Domain.Entities;
using Backend.Domain.Repositories;
using Microsoft.EntityFrameworkCore;


public class CategorieRepositoryEf : ICategorieRepository
{
    private readonly AppDbContext database;

    public CategorieRepositoryEf(AppDbContext db) => database = db;

    public Task<int> SaveCategorie(CancellationToken ct = default)
    {
        return database.SaveChangesAsync(ct);
    }
    public async Task<Categorie> CreateCategorieAsync(Categorie categorie, CancellationToken ct = default)
    {
        await database.AddAsync(categorie, ct);
        return categorie;
    }

    public async Task<IReadOnlyList<Categorie>> GetAllCategoriesAsync(CancellationToken ct = default)
    {
        return await database.Categories.AsNoTracking().Where(p => p.Active).ToListAsync(ct);
    }

    public Task<bool> CheckExistCategorieById(Guid categorieId, CancellationToken ct = default)
    {
        return database.Categories.AnyAsync(c => c.Id == categorieId, ct);
    }
}
