namespace Backend.Domain.Entities;

public class Categorie
{
    public Guid Id { get; init; } = Guid.NewGuid();

    public String Name { get; set; } = null!;

    public String? Description { get; set; }
    public bool Active { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    // navegacion inversa: una categoria tiene muchos productos
    public ICollection<Product> Products { get; set; } = new List<Product>();
    public Guid UserId { get; }
}
