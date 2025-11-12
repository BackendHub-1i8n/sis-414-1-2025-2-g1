using Backend.Domain.Entities;
using Backend.Domain.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

public class UserRepositoryEf : IUserRepository
{
    private readonly AppDbContext database;
    public UserRepositoryEf(AppDbContext db)
    {
        this.database = db;
    }
    public async Task<User> CreateUserAsync(User user, CancellationToken ct = default)
    {
        await database.AddAsync(user, ct);
        await database.SaveChangesAsync(ct);
        return user;
    }

    public async Task<bool> ExistsUserByEmailAsync(string email, CancellationToken ct = default)
    {
        return await database.Users.AnyAsync(user => user.Email == email.ToLower(), ct);
    }

    public async Task<User?> FindUserByEmailAsync(string email, CancellationToken ct = default)
    {
        return await database.Users.AsNoTracking().FirstOrDefaultAsync(user => user.Email == email && user.Active, ct);
    }
}
