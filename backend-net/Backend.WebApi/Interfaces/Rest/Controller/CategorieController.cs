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
    [HttpGet("listar-categorias")]
    [Authorize]
    public async Task<ActionResult<IEnumerable<CategorieResponseDto>>> GetAllProducts(CancellationToken ct)
    {
        var producs = await categorieService.ListAllCategories(ct);
        return Ok(producs.Select( CategorieMapper.entityToDto));
    }
}
