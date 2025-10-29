namespace Backend.Domain.Entities;

public class Product
{
    public Guid Id { get; init; } = Guid.NewGuid(); //3f2504e0-4f89-11d3-9a0c-0305e82c3301
    public string Name { get; set; } = default!;
    public decimal Price { get; set; }
    public bool Active { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}
