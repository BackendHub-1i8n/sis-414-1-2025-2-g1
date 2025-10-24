using System.ComponentModel.DataAnnotations;

namespace Backend.WebApi.Interfaces.Rest.Dto;

// -----------------------------------------------------------------------------
// ✅ REGLA IMPORTANTE PARA RECORDS CON PRIMARY CONSTRUCTOR:
// Las DataAnnotations deben ir en LOS PARÁMETROS del constructor primario.
// Si las pones como atributos de propiedades, ASP.NET Core las ignorará y
// verás el error:
//   "Record type 'X' has validation metadata defined on property 'Y' that will be ignored..."
// -----------------------------------------------------------------------------


// -----------------------------------------------------------------------------
// ProductCreateDto
// - Usado en POST /products
// - Valida que Name no sea vacío y que Price sea decimal > 0.
// - Para decimal siempre usa Range(typeof(decimal), ...) para evitar conversiones implícitas.
// -----------------------------------------------------------------------------
public sealed record ProductCreateDto(
    // Nombre obligatorio y con al menos 1 carácter.
    // No uses [Required] en string con nullables desactivados si no quieres permitir null.
    // Aquí sirve para validación semántica (no vacío).
    [Required, MinLength(1)]
    string Name,

    // Precio mínimo 0.01; el máximo es decimal.MaxValue expresado como string.
    // Nota: Usa la sobrecarga con typeof(decimal); evita la versión genérica de Range.
    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal Price
);

// -----------------------------------------------------------------------------
// ProductUpdateDto (opcional)
// - Útil para PUT/PATCH. Aquí asumimos que ambos campos son requeridos.
// - Si quisieras PATCH parcial, usa tipos anulables y valida en servicio.
// -----------------------------------------------------------------------------
public sealed record ProductUpdateDto(
    [Required, MinLength(1)]
    string Name,

    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal Price
);

// -----------------------------------------------------------------------------
// ProductResponseDto
// - Es el DTO de salida estándar en respuestas 200/201.
// -----------------------------------------------------------------------------
public sealed record ProductResponseDto(Guid Id, string Name, decimal Price, DateTime CreatedAt);
