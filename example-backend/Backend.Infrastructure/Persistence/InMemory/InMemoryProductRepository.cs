// Archivo sugerido: Backend.Infrastructure/Persistence/InMemory/InMemoryProductRepository.cs
// Explicacion detallada (sin tildes, lenguaje simple para estudiantes):
// - Implementa IProductRepository guardando los datos en memoria (sin base de datos).
// - Ideal para pruebas, ejemplos o entorno de desarrollo.
// - No persistira datos entre ejecuciones del programa.

using Backend.Domain.Repositories; // Usa la interfaz IProductRepository (contrato del repositorio)
using Backend.Domain.Entities;     // Usa la entidad Product

namespace Backend.Infrastructure.Persistence.InMemory // Namespace: capa de infraestructura, persistencia en memoria
{
    // sealed: evita que otras clases hereden de esta. Es una implementacion concreta y final.
    public sealed class InMemoryProductRepository : IProductRepository
    {
        // Lista estatica que simula la "tabla" de productos en memoria
        // - static: se comparte una unica lista para todas las instancias del repositorio
        // - readonly: la referencia a la lista no cambia (pero se pueden modificar sus elementos)
        // - Inicializacion con sintaxis de coleccion: se crean 3 productos de ejemplo
        private static readonly List<Product> _items =
        [
            new() { Name = "Laptop",  Price = 1500 }, // new() usa el tipo objetivo (Product) por inferencia
            new() { Name = "Mouse",   Price = 25   },
            new() { Name = "Teclado", Price = 45   },
        ];

        // GetAllAsync: devuelve todos los productos
        // - Task.FromResult: como es en memoria, no hay IO; se retorna una tarea completada al instante
        // - IReadOnlyList<Product>: interfaz de solo lectura para no permitir modificar la lista desde afuera
        // - Importante: devolvemos la lista tal cual; en un caso real podrias devolver una copia para mayor seguridad
        public Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
            => Task.FromResult<IReadOnlyList<Product>>(_items);

        // GetByIdAsync: busca un producto por su Guid Id
        // - FirstOrDefault: retorna el primer elemento que cumpla la condicion o null si no hay coincidencia
        // - ct no se usa porque no hay llamadas IO que cancelar; se mantiene por contrato uniforme
        public Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default)
            => Task.FromResult(_items.FirstOrDefault(p => p.Id == id));

        public Task<Product> CreateAsync(Product product, CancellationToken ct = default)
        {
            // si vino sin Id, creamos una nueva instancia asignando Id y copiando campos
            var entity = product.Id == Guid.Empty
                ? new Product { Id = Guid.NewGuid(), Name = product.Name, Price = product.Price }
                : product;

            _items.Add(entity);
            return Task.FromResult(entity);
        }


        public Task<bool> DeleteAsync(Guid id, CancellationToken ct = default)
        {
            var existing = _items.FirstOrDefault(p => p.Id == id);
            if (existing is null) return Task.FromResult(false);

            _items.Remove(existing);
            return Task.FromResult(true);
        }
    }
}

/*
Notas para estudiantes:
- Este enfoque no es thread-safe: si varias hebras modificaran _items al mismo tiempo, podria haber problemas.
- En una implementacion real con base de datos, GetAllAsync y GetByIdAsync harian llamadas asincronas reales (await).
- Este repositorio es util para pruebas unitarias y para levantar rapido un ejemplo sin configurar DB.
*/
