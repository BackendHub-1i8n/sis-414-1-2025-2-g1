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
    [HttpPost("crear-producto")]
    public async Task<ProductResponseDto> CreateProduct([FromBody] ProductCreateDto prodDto, CancellationToken ct)
    {
        Console.WriteLine(prodDto.NameBlade);
        Console.WriteLine(prodDto.PriceLiger);
        var newProduct = await service.CreateProductServiceAsync(prodDto.NameBlade, prodDto.PriceLiger, ct);
        var resp = ProductMapper.Tranformar_a_responseDto(newProduct);
        return resp;
    }

    [HttpGet("listar-productos")]
    public async Task<ActionResult<IEnumerable<ProductResponseDto>>> GetAllProducts(CancellationToken ct)
    {
        var producs = await service.ListAllProducts(ct);
        return Ok(producs.Select(ProductMapper.Tranformar_a_responseDto));
    }

    [HttpGet("recuperar-producto-id/{aqui_debe_el_id:guid}")]
    public async Task<ActionResult<ProductResponseDto>> GetByIdProduct(Guid aqui_debe_el_id, CancellationToken ct)
    {
        var product = await service.GetByIdProductAsync(aqui_debe_el_id, ct);
        if (product is null) return NotFound();
        return Ok(ProductMapper.Tranformar_a_responseDto(product));
    }
}
