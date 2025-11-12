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

    public async Task<User?> FindByEmailAsync(string email, CancellationToken ct = default)
    {
        var getUser = await userRepository.FindUserByEmailAsync(email, ct);
        return getUser;
    }


    public async Task<User> LoginAsync(string email, string password, CancellationToken ct = default)
    {
        // var user = await userRepository.FindUserByEmailAsync(email, ct);
        // if (user is null)
        // {
        //     throw new UnauthorizedAccessException();
        // }
        var user = await userRepository.FindUserByEmailAsync(email, ct) ?? throw new UnauthorizedAccessException();
        if (!passwordHasher.Verify(password, user.Password))
        {
            throw new UnauthorizedAccessException();
        }
        return user;
    }


}
