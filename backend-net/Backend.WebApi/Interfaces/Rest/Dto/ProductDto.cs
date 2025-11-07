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
    decimal PriceLiger,


    [Required]
    Guid CategorieId

);

public sealed record ProductResponseDto(
    Guid Id,
    string Name,
    decimal Price,
    bool Active,
    Guid? categorieId,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public sealed record ProductResponseUpdateDto(
    Guid Id,
    string Name,
    decimal Price,
    DateTime UpdatedAt
);


public sealed record ProductUpdateDto(
    [Required, MinLength(1)]
    string updateName,

    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal updatePrice
);

public sealed record ProductUpdatePriceDto(
    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal updatePrice
);