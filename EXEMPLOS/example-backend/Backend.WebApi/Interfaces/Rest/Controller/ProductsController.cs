using Microsoft.AspNetCore.Mvc;                 // ASP.NET Core MVC: atributos y clases base para construir controladores HTTP
using Backend.Domain.Services.Interfaces;                 // IProductService: capa de servicios con logica de negocio
using Backend.WebApi.Interfaces.Rest.Dto;      // ProductDto: modelo que se expone por la API
using Backend.WebApi.Interfaces.Rest.Mappers;  // Extension ToDto(): convierte entidad Product a ProductDto

namespace Backend.WebApi.Interfaces.Rest.Controller; // Namespace: agrupa controladores REST de la WebApi

[ApiController] //: activa comportamientos de API (validacion automatica, binding, respuestas 400, etc.)
[Route("api/[controller]")] //: ruta base; [controller] se reemplaza por el nombre "Products" del controlador
public sealed class ProductsController(IProductService service) : ControllerBase
{

  // POST api/products  → insertar
  [HttpPost]
  public async Task<ActionResult<ProductResponseDto>> Create([FromBody] ProductCreateDto dto, CancellationToken ct)
  {
    var product = await service.CreateAsync(dto.Name, dto.Price, ct);
    var resp = ProductMapper.ToDto(product);
    return CreatedAtAction(nameof(GetById), new { id = resp.Id }, resp);
  }

  // GET api/products → listar todo
  [HttpGet]
  public async Task<ActionResult<IEnumerable<ProductResponseDto>>> GetAll(CancellationToken ct)
  {
    var items = await service.ListAsync(ct);
    return Ok(items.Select(ProductMapper.ToDto));
  }

  // GET api/products/{id} → listar uno
  [HttpGet("{id:guid}")]
  public async Task<ActionResult<ProductResponseDto>> GetById(Guid id, CancellationToken ct)
  {
    var item = await service.GetAsync(id, ct);
    if (item is null) return NotFound();
    return Ok(ProductMapper.ToDto(item));
  }

  // DELETE api/products/{id} → eliminar uno
  [HttpDelete("{id:guid}")]
  public async Task<ActionResult> Delete(Guid id, CancellationToken ct)
  {
    var ok = await service.DeleteAsync(id, ct);
    return ok ? NoContent() : NotFound();
  }
}


/*
- Flujo tipico:
  Cliente -> Controller -> Service -> Repository -> DataSource (DB, memoria, etc.) -> vuelve el resultado
- Por que usar DTO y ToDto():
  Para no exponer la entidad de dominio directamente y mantener contratos de API claros y estables.
- Buenas practicas:
  * Manejar validaciones y paginacion en GetAll si la lista crece.
  * Usar ProblemDetails para errores consistentes.
  * Agregar filtros/autorizacion si aplica (atributos [Authorize], etc.).
*/
