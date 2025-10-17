using Microsoft.AspNetCore.Mvc;                 // ASP.NET Core MVC: atributos y clases base para construir controladores HTTP
using Backend.Domain.Services;                 // IProductService: capa de servicios con logica de negocio
using Backend.WebApi.Interfaces.Rest.Dto;      // ProductDto: modelo que se expone por la API
using Backend.WebApi.Interfaces.Rest.Mappers;  // Extension ToDto(): convierte entidad Product a ProductDto

namespace Backend.WebApi.Interfaces.Rest.Controller // Namespace: agrupa controladores REST de la WebApi
{
    [ApiController] //: activa comportamientos de API (validacion automatica, binding, respuestas 400, etc.)
    [Route("api/[controller]")] //: ruta base; [controller] se reemplaza por el nombre "Products" del controlador
    public sealed class ProductsController(IProductService service) : ControllerBase
    {
        // Constructor primario: ASP.NET Core inyecta IProductService (DI). sealed evita herencia del controlador.

        // [HttpGet]: responde a GET /api/products
        // ActionResult<IEnumerable<ProductDto>>: respuesta HTTP que envuelve una coleccion de ProductDto
        // CancellationToken ct: permite cancelar la peticion si el cliente corta la conexion
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll(CancellationToken ct)
        {
            var items = await service.GetAllAsync(ct);   // pide al servicio todos los productos (logica de negocio)
            return Ok(items.Select(x => x.ToDto()));     // 200 OK con la lista mapeada a DTOs (no exponemos entidades)
        }

        // [HttpGet("{id:guid}")]: responde a GET /api/products/{id} donde {id} debe ser un Guid valido
        // ActionResult<ProductDto>: devuelve un unico DTO o NotFound si no existe
        [HttpGet("{id:guid}")]
        public async Task<ActionResult<ProductDto>> GetById(Guid id, CancellationToken ct)
        {
            var item = await service.GetByIdAsync(id, ct); // busca por Id en la capa de servicio
            return item is null
                ? NotFound()           // 404 si no se encontro
                : Ok(item.ToDto());    // 200 OK con el DTO si existe
        }



        [HttpPost]
        public async Task<ActionResult<ProductDto>> Create([FromBody] ProductCreateDto body, CancellationToken ct)
        {
            // [ApiController] valida DataAnnotations y devuelve 400 si es invalido
            var created = await service.CreateAsync(body.ToEntity(), ct);
            var dto = created.ToDto();

            // CreatedAtAction genera cabecera Location apuntando a GET by id
            return CreatedAtAction(nameof(GetById), new { id = dto.Id }, dto);
        }

        // DELETE /api/products/{id}
        // si existe elimina y devuelve 204, si no existe devuelve 404
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
        {
            var removed = await service.DeleteAsync(id, ct);
            return removed ? NoContent() : NotFound();
        }
    }
}

/*
Notas para estudiantes (sin tildes):
- Flujo tipico:
  Cliente -> Controller -> Service -> Repository -> DataSource (DB, memoria, etc.) -> vuelve el resultado
- Por que usar DTO y ToDto():
  Para no exponer la entidad de dominio directamente y mantener contratos de API claros y estables.
- Buenas practicas:
  * Manejar validaciones y paginacion en GetAll si la lista crece.
  * Usar ProblemDetails para errores consistentes.
  * Agregar filtros/autorizacion si aplica (atributos [Authorize], etc.).
*/
