namespace Backend.WebApi.Interfaces.Rest.Controller;

using System.Security.Claims;
using Backend.Domain.Common;
using Backend.Domain.Services.Interfaces;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


[ApiController]
[Route("api/[controller]")]

public class AuthController(IUserService userService) : ControllerBase
{
    [HttpPost("registrar-usuario")]
    public async Task<ActionResult<UserResponseDto>> RegisterUser([FromBody] RegisterUserDto registerUserDto, CancellationToken ct)
    {
        try
        {
            var newUser = await userService.RegisterUserAsync(registerUserDto.Name, registerUserDto.Email, registerUserDto.Password);
            return Ok(AuthMapper.userEntityToUserDto(newUser));

        }
        catch (NotFoundException ex)
        {
            return NotFound(new { message = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return ValidationProblem(detail: ex.Message);
        }
    }
}
