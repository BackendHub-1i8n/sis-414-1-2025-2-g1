namespace Backend.WebApi.Interfaces.Rest.Dto;

using System.ComponentModel.DataAnnotations;

public sealed record ProductDto(
    Guid Id,
    string Name,
    decimal Price
);

public sealed record ProductCreateDto
(
    [Required, MinLength(1)]
    string NameBlade,

    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal PriceLiger

);

public sealed record ProductResponseDto(
    Guid Id,
    string Name,
    decimal Price,
    DateTime CreatedAt
);