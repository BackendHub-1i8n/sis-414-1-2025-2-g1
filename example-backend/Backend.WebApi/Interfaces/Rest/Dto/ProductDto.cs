// - Este tipo es un DTO (Data Transfer Object) usado para exponer/recibir datos en la API.
// - Un DTO separa el modelo que viaja por la red del modelo de dominio (Entity Product).
// - Se usa "record" para inmutabilidad y para tener igualdad por valor (comparar por contenido).

namespace Backend.WebApi.Interfaces.Rest.Dto // Namespace: agrupa los DTOs de la capa WebApi
{
    // sealed record: tipo de dato inmutable y final (no se puede heredar).
    // Sintaxis posicional: define las propiedades en el constructor del record.
    // Ventajas del record:
    //   - Inmutabilidad por defecto (propiedades init-only).
    //   - Metodos deconstruccion, ToString, Equals y GetHashCode generados automaticamente.
    //   - Ideal para mensajes/contratos de API.
    public sealed record ProductDto(
        Guid Id,     // Identificador unico del producto (mismo valor que en la entidad Product)
        string Name, // Nombre legible del producto; debe venir validado desde capas superiores o middleware
        decimal Price // Precio del producto; decimal es preferible para dinero por su precision
    );
}

/*
Notas para estudiantes:
- Por que no enviamos la entidad Product directamente?
  * Para proteger el dominio: evitar exponer propiedades internas o permitir cambios indeseados.
  * Para versionar la API sin romper la logica del dominio.
  * Para aplicar formateos o nombres distintos a los del dominio si la API lo requiere.

- Mapeo tipico (ejemplo de idea):
  * De Entity -> DTO: new ProductDto(p.Id, p.Name, p.Price)
  * De DTO -> Entity (si aplicara): new Product { Id = dto.Id, Name = dto.Name, Price = dto.Price }

- Validaciones:
  * Se recomienda validar que Name no sea vacio y Price sea mayor a 0 antes de crear/enviar el DTO.
*/
