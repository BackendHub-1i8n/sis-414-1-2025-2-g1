namespace Backend.WebApi.Interfaces.Rest.Controller;

using Microsoft.AspNetCore.Mvc;
using Backend.Domain.Services;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;
using Backend.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;

[ApiController]
[Route("api/[controller]")]
public class ProductController(IProductService service) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetAllNose(CancellationToken ct)
    {
        var items = await service.GetAllAsyncLiger(ct);
        return Ok(items.Select(x => x.transformar_a_DTO()));
    }

    [HttpPost]
    public async Task<ActionResult<ProductDto>> CreateControllerBladeProduct([FromBody] ProductCreateDto body, CancellationToken ct)
    {
        var newProductCreate = await service.CreateServiceBladeProductAsync(body.transformar_a_entidad(), ct);
        var productDto = newProductCreate.transformar_a_DTO();
        //return CreatedAtAction(nameof(GetById), new { id = productDto.Id }, productDto);
        return Ok(productDto);
    }
}
