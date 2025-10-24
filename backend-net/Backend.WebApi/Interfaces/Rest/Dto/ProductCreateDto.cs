namespace Backend.WebApi;

using System.ComponentModel.DataAnnotations;


public sealed record ProductCreateDto
(
    [Required, MinLength(1)]
    string NameBlade,

    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal PriceLiger

);
