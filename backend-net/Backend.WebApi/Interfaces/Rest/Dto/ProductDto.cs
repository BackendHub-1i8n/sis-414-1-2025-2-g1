namespace Backend.WebApi.Interfaces.Rest.Dto;

public sealed record ProductDto
(
    Guid id,
    string name,
    decimal Price
);
