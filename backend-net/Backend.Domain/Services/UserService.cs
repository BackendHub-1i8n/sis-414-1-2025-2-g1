namespace Backend.Domain.Services;

using Backend.Domain.Repositories;
using Backend.Domain.Services.Interfaces;
using Backend.Domain.Entities;
public class UserService(IUserRepository userRepository, IPasswordHasher passwordHasher) : IUserService
{
    public async Task<User> RegisterUserAsync(string name, string email, string password, CancellationToken ct = default)
    {
        var checkExitsUser = await userRepository.ExistsUserByEmailAsync(email, ct);
        if (checkExitsUser)
        {
            throw new InvalidCastException("Correo electronio ya existente");
        }
        var hashPassword = passwordHasher.Hash(password);
        var newUser = new User(name, email, hashPassword);
        await userRepository.CreateUserAsync(newUser, ct);
        return newUser;
    }

    public Task<User?> FindByEmailAsync(string email, CancellationToken ct = default)
    {
        throw new NotImplementedException();
    }

    public Task<User> LoginAsync(string email, string password, CancellationToken ct = default)
    {
        throw new NotImplementedException();
    }


}
