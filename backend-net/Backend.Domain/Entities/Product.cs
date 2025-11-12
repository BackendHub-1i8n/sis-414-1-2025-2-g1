namespace Backend.Domain.Entities;

public class Product
{
    public Guid Id { get; init; } = Guid.NewGuid(); //3f2504e0-4f89-11d3-9a0c-0305e82c3301
    public string Name { get; set; } = default!;
    public decimal Price { get; set; }
    public bool Active { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // FK = Foreign Key => clave foranea
    // Es el campo que guarda el Id de otra tabla para crear la relacion    public Guid CategorieId { get; set; }
    public Guid? CategoryId { get; set; }
    //nav => propiedad de navegacion
    //Es la referencia al objeto relacionado, para que EF Core pueda acceder al otro lado

    public Categorie? Category { get; set; }

    public Guid UserId { get; set; }
}
