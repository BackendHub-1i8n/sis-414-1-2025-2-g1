namespace Backend.WebApi.Interfaces.Rest.Mapper;

using Backend.Domain.Entities;
using Backend.WebApi.Interfaces.Rest.Dto;

public class AuthMapper
{
    public static UserResponseDto userEntityToUserDto(User u)
    {
        return new(u.Id, u.Name, u.Email);
    }
}
