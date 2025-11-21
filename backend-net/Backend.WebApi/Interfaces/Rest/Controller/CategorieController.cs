namespace Backend.WebApi.Interfaces.Rest.Controller;

using Microsoft.AspNetCore.Mvc;
using Backend.Domain.Services;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;
using Backend.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;
using Backend.Domain.Common;
using Microsoft.AspNetCore.Authorization;
using Backend.WebApi.Security;

[ApiController]
[Route("api/[controller]")]
public class CategorieController(ICategorieService categorieService) : ControllerBase
{
    [HttpPost("crear-categoria")]
    [Authorize]
    [HasPermission("administrar-usuarios")]
    public async Task<CategorieResponseDto> CreateCategorie([FromBody] CategorieCreateDto categorieCreateDto, CancellationToken ct = default)
    {
        var newCategorie = await categorieService.CreateCategorieServiceAsync(categorieCreateDto.name, categorieCreateDto.description, ct);
        var responseDtoCategorie = CategorieMapper.entityToDto(newCategorie);
        return responseDtoCategorie;

    }
}
