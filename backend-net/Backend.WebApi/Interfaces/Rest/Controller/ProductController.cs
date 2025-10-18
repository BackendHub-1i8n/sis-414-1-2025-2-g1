namespace Backend.WebApi.Interfaces.Rest.Controller;

using Microsoft.AspNetCore.Mvc;
using Backend.Domain.Services;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;

[ApiController]
[Route("api/[controller]")]
public class ProductController(IProductService service) : ControllerBase
{

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll(CancellationToken ct)
    {
        var items = await service.GetAllAsync(ct);
        return Ok(items.Select(x => x.ToDto()));
    }
}
