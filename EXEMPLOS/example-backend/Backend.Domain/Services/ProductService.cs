namespace Backend.Domain.Services; // Capa de dominio: implementaciones concretas de servicios
// - Implementa la logica de negocio para productos usando un repositorio inyectado.
// - Aplica el patron Servicio: coordina reglas de negocio y delega el acceso a datos al repositorio.
// - Usa constructor primario (caracteristica moderna de C#) para inyectar dependencias.

using Backend.Domain.Services.Interfaces;     // Interface IProductService (contrato del servicio de dominio)
using Backend.Domain.Repositories;            // Interface IProductRepository (contrato del repositorio)
using Backend.Domain.Entities;                // Entidad Product
// sealed: evita herencia; esta clase es final.
// ProductService(IProductRepository repo): constructor primario. Inyeccion de dependencias (DI).
// - El contenedor de DI (ej. ASP.NET Core) suministra IProductRepository.
// - repo: dependencia requerida; no debe ser null (el contenedor garantiza instancia valida).
public sealed class ProductService(IProductRepository repo) : IProductService
{
  // Crea un nuevo Product aplicando reglas minimas de negocio
  // - name: nombre del producto (no vacio, no solo espacios)
  // - price: precio del producto (debe ser >= 0 segun esta regla)
  // - ct: token opcional para cancelar la operacion asincronica
  // return: Product creado y persistido (Id ya asignado; CreatedAt seteado por la entidad)
  // excepciones:
  //   - ArgumentException si name es invalido o price < 0
  //   - OperationCanceledException si ct se cancela durante la operacion
  public async Task<Product> CreateAsync(string name, decimal price, CancellationToken ct = default)
  {
    // Validaciones de entrada (fail fast)
    if (string.IsNullOrWhiteSpace(name)) throw new ArgumentException("Name is required");
    if (price < 0) throw new ArgumentException("Price must be >= 0");

    // Normalizacion de datos: Trim para evitar espacios al inicio/fin
    var product = new Product { Name = name.Trim(), Price = price };

    // Persistencia: insertar y confirmar cambios via repositorio
    await repo.InsertAsync(product, ct);
    await repo.SaveChangesAsync(ct); // en EF Core confirma cambios; otras implementaciones pueden ser no-op
    return product;
  }

  // Lista todos los Product
  // - ct: token opcional para cancelar
  // - nota: si el origen de datos es grande, considerar paginacion en futuras versiones
  public Task<IReadOnlyList<Product>> ListAsync(CancellationToken ct = default)
      => repo.GetAllAsync(ct); // metodo de expresion para brevedad

  // Obtiene un Product por Id
  // - id: identificador del producto
  // - return: Product si existe, null si no se encuentra
  public Task<Product?> GetAsync(Guid id, CancellationToken ct = default)
      => repo.GetByIdAsync(id, ct);

  // Elimina un Product por Id
  // - return: true si se elimino, false si no existia
  // - nota: solo guarda cambios si hubo eliminacion efectiva
  public async Task<bool> DeleteAsync(Guid id, CancellationToken ct = default)
  {
    var ok = await repo.DeleteByIdAsync(id, ct);
    if (ok) await repo.SaveChangesAsync(ct);
    return ok;
  }
}


/*
- Diferencia Servicio vs Repositorio:
  * Repositorio: acceso a datos (leer/escribir). No debe contener reglas de negocio.
  * Servicio: coordina reglas de negocio, validaciones y orquesta uno o varios repositorios.
- Inyeccion de dependencias:
  * Permite cambiar IProductRepository por otra implementacion (InMemory, SQL, Mongo) sin tocar el servicio.
  * Facilita pruebas unitarias con dobles (mocks/fakes).
- Mejora posible:
  * Agregar reglas adicionales (unicidad de nombre, rangos de precio) y manejo de errores de dominio dedicados.
*/
