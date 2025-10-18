namespace Backend.Domain.Entities;

public class Product
{
    public Guid Id { get; init; } = Guid.NewGuid();
    public String Name { get; set; } = default!;
    public Decimal Price { get; set; }

}
