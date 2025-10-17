// - Esta interfaz define el contrato de un repositorio para la entidad Product.
// - Un "repositorio" es una capa que se encarga de leer y escribir datos (por ejemplo en base de datos).
// - La interfaz solo dice "que" metodos existen; la implementacion dira "como" se hacen.

// Importa la entidad Product para usarla como tipo de dato en las firmas de los metodos
using Backend.Domain.Entities;

namespace Backend.Domain.Repositories // Namespace: carpeta logica para agrupar repositorios del dominio
{
    // interface: solo define la forma (firma) de los metodos; no tiene codigo dentro
    public interface IProductRepository
    {
        // GetAllAsync: devuelve todos los productos
        // - Task<IReadOnlyList<Product>>: operacion asincrona que al completar entrega una lista de solo lectura de Product
        //   * Task: indica que el metodo es asincrono (se ejecuta sin bloquear el hilo)
        //   * IReadOnlyList<Product>: lista que no se puede modificar (no agregar, no remover), solo leer
        // - CancellationToken ct = default: permite cancelar la operacion desde afuera (opcional)
        //   * default: si no pasan un token, se usa uno por defecto (no cancela)
        Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default);

        // GetByIdAsync: busca un producto por su identificador
        // - Guid id: identificador unico del producto
        // - Task<Product?>: asincrono, retorna un Product o null si no existe
        //   * el signo ?: tipo anulable, puede no encontrarse el producto
        // - CancellationToken ct = default: permite cancelar la operacion (opcional)
        Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default);

        // crear un nuevo producto
        // retorna la entidad creada (con Id asignado)
        Task<Product> CreateAsync(Product product, CancellationToken ct = default);

        // eliminar por id
        // retorna true si elimino algo, false si no encontro el id
        Task<bool> DeleteAsync(Guid id, CancellationToken ct = default);
    }
}

/*
Notas para estudiantes:
- Por que usar interfaz?
  * Para poder cambiar la implementacion (por ejemplo, hoy en memoria, manana en SQL) sin cambiar el resto del codigo.
  * Facilita pruebas unitarias usando dobles (mocks/fakes).

- Implementacion tipica:
  public class ProductRepository : IProductRepository
  {
      // aqui irian dependencias como un DbContext (EF Core) o un cliente de Mongo, etc.
      public async Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default) { ... }
      public async Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default) { ... }
  }

- Uso del CancellationToken:
  * Permite cortar operaciones largas (consultas pesadas) cuando el usuario cierra la peticion o ya no hace falta continuar.
*/
