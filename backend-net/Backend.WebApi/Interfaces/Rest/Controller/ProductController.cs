namespace Backend.WebApi.Interfaces.Rest.Controller;

using Microsoft.AspNetCore.Mvc;
using Backend.Domain.Services;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;
using Backend.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;
using Backend.Domain.Common;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
public class ProductController(IProductService service) : ControllerBase
{
    [HttpPost("crear-producto")]
    [Authorize]
    public async Task<ActionResult<ProductResponseDto>> CreateProduct([FromBody] ProductCreateDto prodDto, CancellationToken ct)
    {
        try
        {
            var newProduct = await service.CreateProductServiceAsync(prodDto.NameBlade, prodDto.PriceLiger, prodDto.CategorieId, ct);
            var resp = ProductMapper.Tranformar_a_responseDto(newProduct);
            return resp;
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

    [HttpGet("listar-productos")]
    [Authorize]
    public async Task<ActionResult<IEnumerable<ProductResponseDto>>> GetAllProducts(CancellationToken ct)
    {
        var producs = await service.ListAllProducts(ct);
        return Ok(producs.Select(ProductMapper.Tranformar_a_responseDto));
    }

    /// <summary>
    /// Obtiene un producto por su identificador
    /// </summary>
    /// <remarks>
    /// Devuelve el detalle del producto si existe.
    /// Requiere un token JWT valido (Header: Authorization: Bearer {token}).
    /// </remarks>
    /// <param name="id">Identificador del producto (Guid)</param>
    /// <response code="200">Producto encontrado</response>
    /// <response code="401">No autorizado (sin token o token invalido)</response>
    /// <response code="404">No encontrado</response>

    [Produces("application/json")]
    [ProducesResponseType(typeof(ProductResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [HttpGet("recuperar-producto-id/{aqui_debe_el_id:guid}")]
    [Authorize]
    public async Task<ActionResult<ProductResponseDto>> GetByIdProduct(Guid aqui_debe_el_id, CancellationToken ct)
    {
        try
        {
            var product = await service.GetByIdProductAsync(aqui_debe_el_id, ct);
            if (product is null) return NotFound();
            return Ok(ProductMapper.Tranformar_a_responseDto(product));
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

    [HttpPut("actualizar-producto-por-id/{productId:guid}")]
    [Authorize]
    public async Task<ActionResult<ProductResponseUpdateDto>> UpdateProductComplete(Guid productId, [FromBody] ProductUpdateDto productUpdate, CancellationToken ct)
    {
        try
        {
            var updateProduct = await service.UpdateCompleteProductAsync(productId, productUpdate.updateName, productUpdate.updatePrice, ct);
            return Ok(updateProduct.Tranformar_a_response_update_Dto());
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

    [HttpPatch("actualizar-precio-producto-id/{productId:guid}")]
    [Authorize]
    public async Task<ActionResult<ProductResponseUpdateDto>> UpdateProductPrice(Guid productId, [FromBody] ProductUpdatePriceDto productPrice, CancellationToken ct)
    {
        try
        {
            var updateProduct = await service.UpdatePriceProductAsync(productId, productPrice.updatePrice, ct);
            return Ok(updateProduct.Tranformar_a_response_update_Dto());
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

    [HttpDelete("eliminar-producto-id/{productId:guid}")]
    [Authorize]
    public async Task<ActionResult<ProductResponseDto>> DeleteProductId(Guid productId, CancellationToken ct)
    {
        try
        {
            var product = await service.DeleteProductLogicAsync(productId, ct);
            if (product is null) return NotFound();
            return Ok(ProductMapper.Tranformar_a_responseDto(product));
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
