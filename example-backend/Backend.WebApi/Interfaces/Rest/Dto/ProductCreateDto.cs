using System.ComponentModel.DataAnnotations;

namespace Backend.WebApi.Interfaces.Rest.Dto;

// Las anotaciones van en los PARAMETROS del primary constructor (sin target o con [param:])
public sealed record ProductCreateDto(
    [Required, MinLength(1)]
    string Name,

    // Range para decimal: usa la sobrecarga con typeof(decimal) para evitar problemas de conversion
    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal Price
);
