// - Implementa la logica de negocio para productos usando un repositorio inyectado.
// - Aplica el patron Servicio: coordina reglas de negocio y delega el acceso a datos al repositorio.
// - Usa constructor primario (caracteristica moderna de C#) para inyectar dependencias.

using Backend.Domain.Services;     // Interface IProductService (contrato del servicio de dominio)
using Backend.Domain.Repositories; // Interface IProductRepository (contrato del repositorio)
using Backend.Domain.Entities;     // Entidad Product

namespace Backend.Infrastructure.Services // Capa de infraestructura: implementaciones concretas de servicios
{
    // sealed: evita herencia; esta clase es final.
    // ProductService(IProductRepository repo): constructor primario. Inyeccion de dependencias (DI).
    // - El runtime (por ejemplo ASP.NET Core) proveera una instancia de IProductRepository al crear este servicio.
    public sealed class ProductService(IProductRepository repo) : IProductService
    {
        // GetAllAsync: devuelve todos los productos
        // - No implementa logica adicional aqui; delega directo al repositorio.
        // - En un caso real, aqui podrias aplicar reglas (filtrar, ordenar, validar) antes de retornar.
        // - CancellationToken ct permite cancelar si la operacion se vuelve innecesaria.
        public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
            => repo.GetAllAsync(ct); // expression-bodied member: sintaxis corta para delegar la llamada

        // GetByIdAsync: obtiene un producto por su Guid Id
        // - Delegacion al repositorio. Retorna null si no existe.
        // - En logica real podrias:
        //   * validar el formato del Id
        //   * lanzar excepciones de negocio si no se encuentra
        //   * mapear a DTOs u otros modelos
        public Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default)
            => repo.GetByIdAsync(id, ct);

        public Task<Product> CreateAsync(Product product, CancellationToken ct = default)
        {
            // aqui podrias validar reglas de negocio (por ejemplo price > 0, name no vacio)
            // si todo ok, delega al repo
            return repo.CreateAsync(product, ct);
        }

        public Task<bool> DeleteAsync(Guid id, CancellationToken ct = default)
            => repo.DeleteAsync(id, ct);

    }
}

/*
Notas para estudiantes:
- Diferencia Servicio vs Repositorio:
  * Repositorio: acceso a datos (leer/escribir). No debe contener reglas de negocio.
  * Servicio: coordina reglas de negocio, validaciones y orquesta uno o varios repositorios.
- Inyeccion de dependencias:
  * Permite cambiar IProductRepository por una implementacion distinta (InMemory, SQL, Mongo) sin tocar el servicio.
  * Facilita pruebas unitarias creando dobles (mocks/fakes) para el repositorio.
- Mejora posible:
  * Agregar validaciones (Name no vacio, Price > 0) cuando crees o actualices productos (metodos que podrias agregar luego).
*/
