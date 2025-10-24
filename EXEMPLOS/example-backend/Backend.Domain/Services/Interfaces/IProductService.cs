// - Esta interfaz define el contrato de logica de negocio para manejar productos.
// - Los servicios del dominio aplican reglas, validaciones y coordinan la comunicacion entre repositorios y controladores.
// - Aqui solo se define "que hace" el servicio, no "como lo hace".

using Backend.Domain.Entities; // Importa la clase Product para poder usarla en las firmas de los metodos

namespace Backend.Domain.Services.Interfaces; // Namespace: agrupa las interfaces o clases de servicios del dominio

// interface: contrato que define las operaciones que debe cumplir un servicio de productos
public interface IProductService
{
    // Crea un nuevo producto aplicando reglas de negocio
    // - name: nombre del producto, no debe ser vacio ni nulo
    // - price: precio, debe ser mayor a 0
    // - ct: token opcional para cancelar la operacion
    // - return: el Product creado (ya con Id asignado)
    // - puede lanzar excepcion si las validaciones fallan
    Task<Product> CreateAsync(string name, decimal price, CancellationToken ct = default);

    // Lista todos los productos disponibles
    // - return: coleccion de solo lectura con los productos existentes
    // - ct: token opcional para cancelar
    // - nota: en implementaciones grandes, podria incluir paginacion o filtros
    Task<IReadOnlyList<Product>> ListAsync(CancellationToken ct = default);

    // Obtiene un producto por su identificador unico
    // - id: Guid del producto
    // - return: Product si se encontro, null si no existe
    // - ct: token opcional para cancelar
    Task<Product?> GetAsync(Guid id, CancellationToken ct = default);

    // Elimina un producto existente
    // - id: Guid del producto a eliminar
    // - return: true si se elimino correctamente, false si no existia
    // - ct: token opcional para cancelar
    // - nota: la implementacion puede validar si el producto esta en uso antes de eliminarlo
    Task<bool> DeleteAsync(Guid id, CancellationToken ct = default);
}


/*
Notas adicionales:
- Un servicio no almacena datos, solo los procesa o valida.
- Se usa junto a un repositorio para separar logica de negocio de acceso a datos.
- Ejemplo de uso: el controlador llama al servicio para obtener productos, y el servicio llama al repositorio.
*/
