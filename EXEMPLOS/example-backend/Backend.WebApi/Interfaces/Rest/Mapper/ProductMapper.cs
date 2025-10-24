// - Define un mapper para convertir la entidad de dominio Product a su DTO ProductDto.
// - Usa un metodo de extension para escribir p.ToDto() de forma limpia y legible.

using Backend.Domain.Entities;           // Importa la entidad Product (modelo del dominio)
using Backend.WebApi.Interfaces.Rest.Dto; // Importa el DTO ProductDto (modelo para la API)

namespace Backend.WebApi.Interfaces.Rest.Mappers; // Namespace: carpeta logica para mapeadores de la capa WebApi

// static class: no se instancia; solo contiene metodos utilitarios (helpers) relacionados al mapeo
public static class ProductMapper
{
  // Metodo de extension ToDto:
  // - "this Product p" convierte el metodo en extension, permitiendo usar sintaxis p.ToDto()
  // - Retorna un nuevo ProductDto con los valores copiados desde la entidad p
  // - Mapeo 1 a 1: Id -> Id, Name -> Name, Price -> Price
  public static ProductDto ToDto(this Product p)
      => new(p.Id, p.Name, p.Price); // sintaxis posicional del record ProductDto

  public static Product ToEntity(this ProductCreateDto dto)
      => new Product { Name = dto.Name, Price = dto.Price };

  public static ProductResponseDto ToResponseDto(Product p)
=> new(p.Id, p.Name, p.Price, p.CreatedAt);
}


/*
- Por que un mapper?
  * Separa el dominio de la API. Si cambias la entidad o el DTO, solo actualizas el mapeo.
  * Centraliza transformaciones (ej. formateos, redondeos, cambios de nombre) en un solo lugar.

- Metodo de extension:
  * Permite escribir p.ToDto() en lugar de ProductMapper.ToDto(p), mejorando legibilidad.
  * Reglas: la clase debe ser static y el primer parametro lleva la palabra clave "this".

- Posibles mejoras:
  * Validar null: si p pudiera ser null, agregar una version segura: p is null ? null : p.ToDto()
  * Mapeo inverso FromDto si la API recibe ProductDto para crear/editar entidades.
*/
