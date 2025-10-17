// Archivo sugerido: Backend.Domain/Services/IProductService.cs
// Explicacion detallada (sin tildes, lenguaje simple para estudiantes):
// - Esta interfaz define el contrato de logica de negocio para manejar productos.
// - Los servicios del dominio aplican reglas, validaciones y coordinan la comunicacion entre repositorios y controladores.
// - Aqui solo se define "que hace" el servicio, no "como lo hace".

using Backend.Domain.Entities; // Importa la clase Product para poder usarla en las firmas de los metodos

namespace Backend.Domain.Services // Namespace: agrupa las interfaces o clases de servicios del dominio
{
    // interface: contrato que define las operaciones que debe cumplir un servicio de productos
    public interface IProductService
    {
        // GetAllAsync:
        // - Obtiene todos los productos del sistema.
        // - Task<IReadOnlyList<Product>>: tarea asincrona que retorna una lista de solo lectura de Product.
        // - CancellationToken ct = default: parametro opcional que permite cancelar la operacion.
        Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default);

        // GetByIdAsync:
        // - Busca un producto especifico usando su identificador unico (Guid).
        // - Retorna el producto encontrado o null si no existe.
        // - Task<Product?> indica que el resultado puede ser nulo.
        Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default);


        Task<Product> CreateAsync(Product product, CancellationToken ct = default);

        Task<bool> DeleteAsync(Guid id, CancellationToken ct = default);
    }
}

/*
Notas adicionales:
- Un servicio no almacena datos, solo los procesa o valida.
- Se usa junto a un repositorio para separar logica de negocio de acceso a datos.
- Ejemplo de uso: el controlador llama al servicio para obtener productos, y el servicio llama al repositorio.
*/
