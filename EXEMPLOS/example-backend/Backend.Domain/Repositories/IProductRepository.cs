// - Esta interfaz define el contrato de un repositorio para la entidad Product.
// - Un "repositorio" es una capa que se encarga de leer y escribir datos (por ejemplo en base de datos).
// - La interfaz solo dice "que" metodos existen; la implementacion dira "como" se hacen.
namespace Backend.Domain.Repositories; // Namespace: carpeta logica para agrupar repositorios del dominio
// Importa la entidad Product para usarla como tipo de dato en las firmas de los metodos
using Backend.Domain.Entities;

// interface: solo define la forma (firma) de los metodos; no tiene codigo dentro
public interface IProductRepository
{
    // Inserta un nuevo Product en el origen de datos
    // - product: entidad a insertar (debe traer Name y Price validos)
    // - ct: token opcional para cancelar la operacion
    // - return: la entidad insertada (normalmente con Id asignado por la app o el ORM)
    // - puede lanzar OperationCanceledException si ct se cancela
    Task<Product> InsertAsync(Product product, CancellationToken ct = default);

    // Obtiene todos los Product
    // - return: lista de solo lectura (IReadOnlyList) para evitar modificaciones accidentales
    // - ct: token opcional para cancelar
    // - nota: si hay muchos registros, la implementacion deberia paginar o filtrar
    Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default);

    // Busca un Product por su Id
    // - id: Guid del Product
    // - return: Product si existe, null si no se encontro
    // - ct: token opcional para cancelar
    Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default);

    // Elimina un Product por Id
    // - id: Guid del Product
    // - return: true si se elimino, false si no existia
    // - ct: token opcional para cancelar
    Task<bool> DeleteByIdAsync(Guid id, CancellationToken ct = default);

    // Persiste los cambios pendientes en la unidad de trabajo
    // - return: numero de filas afectadas (depende del proveedor, ej. EF Core)
    // - ct: token opcional para cancelar
    // - nota: algunas implementaciones pueden guardar automaticamente; en EF Core se usa para confirmar transacciones
    Task<int> SaveChangesAsync(CancellationToken ct = default);
}


/*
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
