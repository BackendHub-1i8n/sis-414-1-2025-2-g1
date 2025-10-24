// - Esta clase representa una entidad del dominio llamada "Product".
// - Una "entidad" en dominio es un objeto con identidad propia (Id) y atributos (Name, Price).
// - Los comentarios explican cada parte paso a paso.
// Namespace: como una carpeta logica para organizar el codigo
namespace Backend.Domain.Entities;

// Clase publica: se puede usar desde otros proyectos/capas (por ejemplo WebApi o Infrastructure)
public class Product
{
  // Id: identificador unico global del producto
  // - Tipo Guid: genera valores casi imposibles de repetir (ej. 3f2504e0-4f89-11d3-9a0c-0305e82c3301)
  // - init: solo se puede asignar al crear la instancia; evita que cambien la identidad despues
  // - Guid.NewGuid(): crea un nuevo Guid automaticamente cuando haces new Product()
  public Guid Id { get; init; } = Guid.NewGuid();

  // Name: nombre legible del producto
  // - string: texto
  // - default!: operador de anulacion (null-forgiving). Le dice al compilador que luego tendra un valor no nulo.
  //   Por que no le damos un valor aqui? Porque normalmente vendra de una capa superior (DTO, formulario, etc).
  //   Alternativa: podríamos iniciar en "" (string vacio) si quieres evitar el default!
  public string Name { get; set; } = default!;

  // Price: precio del producto
  // - decimal: recomendado para dinero por su precision (evita errores de redondeo de float/double)
  // - no se establece valor por defecto: 0 por defecto si no lo asignas, pero lo normal es asignarlo al crear
  public decimal Price { get; set; }

  // CreatedAt: fecha de creacion del producto en UTC
  // - DateTime: marca temporal
  // - UtcNow: usar UTC evita problemas entre zonas horarias
  // - Puedes complementar con default en BD (ej: now()) para redundancia
  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}


/*
- Donde colocar este archivo:
  Backend.Domain/
    Entities/
      Product.cs

- Uso tipico:
  var p = new Product { Name = "Teclado", Price = 150.50m };
  // p.Id ya viene con un Guid unico gracias a NewGuid()
  // p.Name y p.Price deben ser asignados por quien crea el objeto

- Buenas practicas que puedes agregar despues:
  1) Validaciones: asegurar que Name no sea vacio y Price sea mayor a 0
  2) Inmutabilidad parcial: dejar set privados y construir via constructor si quieres mas control
*/