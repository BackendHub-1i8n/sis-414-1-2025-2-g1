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
    [HttpPost]
    public async Task<ProductResponseDto> CreateProduct([FromBody] ProductCreateDto prodDto, CancellationToken ct)
    {
        Console.WriteLine(prodDto.NameBlade);
        Console.WriteLine(prodDto.PriceLiger);
        var newProduct = await service.CreateProductServiceAsync(prodDto.NameBlade, prodDto.PriceLiger, ct);
        var resp = ProductMapper.Tranformar_a_responseDto(newProduct);
        return resp;
    }
}
