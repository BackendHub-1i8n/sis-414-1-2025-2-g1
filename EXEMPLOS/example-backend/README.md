# Configuracion y creacion del BACKEND SIS-313 en .NET c#

## PRIMER PASO:
## Creacion del proyecto
1.- Cree el proyecto en **vsCode** con *ctrl+shift+p* seleccionando .NET: new proyect...
(para habilitar .net en vs code ingrese a: https://dotnet.microsoft.com/es-es/learn/dotnet/hello-world-tutorial/install)

2.- seleccione **ASP.NET Core Web Api**

3.- guarde el proyecto con el nombre **Backend.WebApi** *puede colocar el nombre que desee pero recuerde que este se ira aplicando a lo lorgo del proyecto*

4.- seleccione la carpeta donde guardara el proyecto 

## Hacer correr el proyecto desde terminal

```sh
dotnet restore
dotnet run --project Backend.WebApi
```

### Configuracion proyecto ONION nivel BASICO
```sh
carpeta-donde-guardo-el-proyecto/
├─ Backend.Domain/
│  ├─ Entities/
│  └─ Services/
│  │  └─ Interfaces/
│  └─ Repositories/
├─ Backend.Infrastructure/
│  ├─ Persistence/
│  │  └─ InMemory/
└─ Backend.WebApi/  (WebApi)
   └─ Interfaces/
      └─ Rest/
         ├─ Controller/
         └─ Dto/
         └─ Mapper/
```
#### Crear Domain e Infrastructure

```sh
dotnet new classlib -n Backend.Domain
dotnet new classlib -n Backend.Infrastructure
```

#### Agrega referencias de capas (WebApi -> Domain/Infrastructure, Infrastructure -> Domain)

```sh
dotnet add Backend.WebApi reference Backend.Domain
dotnet add Backend.WebApi reference Backend.Infrastructure
dotnet add Backend.Infrastructure reference Backend.Domain
```

***Debe crear las carpetas como las ve en la configuracion onion de nivel basico***

#### SOLUCION SI NO RECONOCE LOS USINGS EN EL PROYECTO 
```sh
dotnet sln add Backend.Domain/Backend.Domain.csproj \
Backend.Infrastructure/Backend.Infrastructure.csproj \
Backend.WebApi/Backend.WebApi.csproj
```
## Creando el codigo base
Se debe seguir el siguiente orden en la creacion de archivos para poder poner en practica la estructura que acabamos de crear

1.- Domain: Entidad → Repositorio (interface) → Servicio (interface) -> Servicio (Implementacion).

2.- Infrastructure: Persistencia (implementacion).

3.- WebApi: DTO → Mapper → Controller → Registro en DI.

Regla practica: avanza de adentro hacia afuera (Domain → Infrastructure → WebApi) y compila entre etapas para detectar roturas temprano.

#### Crear clases desde terminal
```sh
dotnet new class -n NombreDeClase
```
### Creamos la entidad en /Backend.Domain/Entities/Product.cs
```cs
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
}


/*
Notas utiles para estudiantes:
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
```
### Creamos el repositorio en /Backend.Domain/Repositories/IProductRepository.cs

```cs

// - Esta interfaz define el contrato de un repositorio para la entidad Product.
// - Un "repositorio" es una capa que se encarga de leer y escribir datos (por ejemplo en base de datos).
// - La interfaz solo dice "que" metodos existen; la implementacion dira "como" se hacen.

// Importa la entidad Product para usarla como tipo de dato en las firmas de los metodos
using Backend.Domain.Entities;

namespace Backend.Domain.Repositories; // Namespace: carpeta logica para agrupar repositorios del dominio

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

```
### Creamos el servicio en /Backend.Domain/Repositories/IProductService.cs
```cs
// - Esta interfaz define el contrato de logica de negocio para manejar productos.
// - Los servicios del dominio aplican reglas, validaciones y coordinan la comunicacion entre repositorios y controladores.
// - Aqui solo se define "que hace" el servicio, no "como lo hace".

using Backend.Domain.Entities; // Importa la clase Product para poder usarla en las firmas de los metodos

namespace Backend.Domain.Services; // Namespace: agrupa las interfaces o clases de servicios del dominio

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


/*
Notas adicionales:
- Un servicio no almacena datos, solo los procesa o valida.
- Se usa junto a un repositorio para separar logica de negocio de acceso a datos.
- Ejemplo de uso: el controlador llama al servicio para obtener productos, y el servicio llama al repositorio.
*/

```
### Creamos el servicio en /Backend.Infrastructure/Persistence/ProductService.cs
```cs
// - Implementa la logica de negocio para productos usando un repositorio inyectado.
// - Aplica el patron Servicio: coordina reglas de negocio y delega el acceso a datos al repositorio.
// - Usa constructor primario (caracteristica moderna de C#) para inyectar dependencias.

using Backend.Domain.Services;     // Interface IProductService (contrato del servicio de dominio)
using Backend.Domain.Repositories; // Interface IProductRepository (contrato del repositorio)
using Backend.Domain.Entities;     // Entidad Product
using Backend.Domain.Services.Interfaces;

namespace Backend.Domain.Services; // Capa de dominio: implementaciones concretas de servicios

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

```
### Creamos la persistencia en /Backend.Infrastructure/Persistence/InMemory/InMemoryProductRepository.cs
```cs
// - Implementa IProductRepository guardando los datos en memoria (sin base de datos).
// - Ideal para pruebas, ejemplos o entorno de desarrollo.
// - No persistira datos entre ejecuciones del programa.

using Backend.Domain.Repositories; // Usa la interfaz IProductRepository (contrato del repositorio)
using Backend.Domain.Entities;     // Usa la entidad Product

namespace Backend.Infrastructure.Persistence.InMemory; // Namespace: capa de infraestructura, persistencia en memoria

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


/*
Notas para estudiantes:
- Este enfoque no es thread-safe: si varias hebras modificaran _items al mismo tiempo, podria haber problemas.
- En una implementacion real con base de datos, GetAllAsync y GetByIdAsync harian llamadas asincronas reales (await).
- Este repositorio es util para pruebas unitarias y para levantar rapido un ejemplo sin configurar DB.
*/

```
### Creamos el dto (data transfer object) en /Backend.WebApi/Rest/Dto/ProductDto.cs
```cs
// - Este tipo es un DTO (Data Transfer Object) usado para exponer/recibir datos en la API.
// - Un DTO separa el modelo que viaja por la red del modelo de dominio (Entity Product).
// - Se usa "record" para inmutabilidad y para tener igualdad por valor (comparar por contenido).

namespace Backend.WebApi.Interfaces.Rest.Dto; // Namespace: agrupa los DTOs de la capa WebApi

// sealed record: tipo de dato inmutable y final (no se puede heredar).
// Sintaxis posicional: define las propiedades en el constructor del record.
// Ventajas del record:
//   - Inmutabilidad por defecto (propiedades init-only).
//   - Metodos deconstruccion, ToString, Equals y GetHashCode generados automaticamente.
//   - Ideal para mensajes/contratos de API.
public sealed record ProductDto(
    Guid Id,     // Identificador unico del producto (mismo valor que en la entidad Product)
    string Name, // Nombre legible del producto; debe venir validado desde capas superiores o middleware
    decimal Price // Precio del producto; decimal es preferible para dinero por su precision
);


/*
Notas para estudiantes:
- Por que no enviamos la entidad Product directamente?
  * Para proteger el dominio: evitar exponer propiedades internas o permitir cambios indeseados.
  * Para versionar la API sin romper la logica del dominio.
  * Para aplicar formateos o nombres distintos a los del dominio si la API lo requiere.

- Mapeo tipico (ejemplo de idea):
  * De Entity -> DTO: new ProductDto(p.Id, p.Name, p.Price)
  * De DTO -> Entity (si aplicara): new Product { Id = dto.Id, Name = dto.Name, Price = dto.Price }

- Validaciones:
  * Se recomienda validar que Name no sea vacio y Price sea mayor a 0 antes de crear/enviar el DTO.
*/


```
### Creamos el mapper en /Backend.WebApi/Rest/Mapper/ProductMapper.cs
```cs
// - Define un mapper para convertir la entidad de dominio Product a su DTO ProductDto.
// - Usa un metodo de extension para escribir p.ToDto() de forma limpia y legible.

using Backend.Domain.Entities;           // Importa la entidad Product (modelo del dominio)
using Backend.WebApi.Interfaces.Rest.Dto; // Importa el DTO ProductDto (modelo para la API)

namespace Backend.WebApi.Interfaces.Rest.Mappers; // Namespace: carpeta logica para mapeadores de la capa WebApi

// static class: no se instancia; solo contiene metodos utilitarios (helpers) relacionados al mapeo
public static class ProductMapper
{
  // Metodo de extension ToDto:
  // - "this Product p" convierte el metodo en extension, permitiendo usar sintaxis p.ToDto()
  // - Retorna un nuevo ProductDto con los valores copiados desde la entidad p
  // - Mapeo 1 a 1: Id -> Id, Name -> Name, Price -> Price
  public static ProductDto ToDto(this Product p)
      => new(p.Id, p.Name, p.Price); // sintaxis posicional del record ProductDto

  public static Product ToEntity(this ProductCreateDto dto)
      => new Product { Name = dto.Name, Price = dto.Price };
}


/*
Notas para estudiantes:
- Por que un mapper?
  * Separa el dominio de la API. Si cambias la entidad o el DTO, solo actualizas el mapeo.
  * Centraliza transformaciones (ej. formateos, redondeos, cambios de nombre) en un solo lugar.

- Metodo de extension:
  * Permite escribir p.ToDto() en lugar de ProductMapper.ToDto(p), mejorando legibilidad.
  * Reglas: la clase debe ser static y el primer parametro lleva la palabra clave "this".

- Posibles mejoras:
  * Validar null: si p pudiera ser null, agregar una version segura: p is null ? null : p.ToDto()
  * Mapeo inverso FromDto si la API recibe ProductDto para crear/editar entidades.
*/

```
### Creamos el controller en /Backend.WebApi/Rest/Controller/ProductController.cs
```cs
using Microsoft.AspNetCore.Mvc;                 // ASP.NET Core MVC: atributos y clases base para construir controladores HTTP
using Backend.Domain.Services;                 // IProductService: capa de servicios con logica de negocio
using Backend.WebApi.Interfaces.Rest.Dto;      // ProductDto: modelo que se expone por la API
using Backend.WebApi.Interfaces.Rest.Mappers;  // Extension ToDto(): convierte entidad Product a ProductDto

namespace Backend.WebApi.Interfaces.Rest.Controller; // Namespace: agrupa controladores REST de la WebApi

[ApiController] //: activa comportamientos de API (validacion automatica, binding, respuestas 400, etc.)
[Route("api/[controller]")] //: ruta base; [controller] se reemplaza por el nombre "Products" del controlador
public sealed class ProductsController(IProductService service) : ControllerBase
{
  // Constructor primario: ASP.NET Core inyecta IProductService (DI). sealed evita herencia del controlador.

  // [HttpGet]: responde a GET /api/products
  // ActionResult<IEnumerable<ProductDto>>: respuesta HTTP que envuelve una coleccion de ProductDto
  // CancellationToken ct: permite cancelar la peticion si el cliente corta la conexion
  [HttpGet]
  public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll(CancellationToken ct)
  {
    var items = await service.GetAllAsync(ct);   // pide al servicio todos los productos (logica de negocio)
    return Ok(items.Select(x => x.ToDto()));     // 200 OK con la lista mapeada a DTOs (no exponemos entidades)
  }

  // [HttpGet("{id:guid}")]: responde a GET /api/products/{id} donde {id} debe ser un Guid valido
  // ActionResult<ProductDto>: devuelve un unico DTO o NotFound si no existe
  [HttpGet("{id:guid}")]
  public async Task<ActionResult<ProductDto>> GetById(Guid id, CancellationToken ct)
  {
    var item = await service.GetByIdAsync(id, ct); // busca por Id en la capa de servicio
    return item is null
        ? NotFound()           // 404 si no se encontro
        : Ok(item.ToDto());    // 200 OK con el DTO si existe
  }



  [HttpPost]
  public async Task<ActionResult<ProductDto>> Create([FromBody] ProductCreateDto body, CancellationToken ct)
  {
    // [ApiController] valida DataAnnotations y devuelve 400 si es invalido
    var created = await service.CreateAsync(body.ToEntity(), ct);
    var dto = created.ToDto();

    // CreatedAtAction genera cabecera Location apuntando a GET by id
    return CreatedAtAction(nameof(GetById), new { id = dto.Id }, dto);
  }

  // DELETE /api/products/{id}
  // si existe elimina y devuelve 204, si no existe devuelve 404
  [HttpDelete("{id:guid}")]
  public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
  {
    var removed = await service.DeleteAsync(id, ct);
    return removed ? NoContent() : NotFound();
  }
}


/*
Notas para estudiantes (sin tildes):
- Flujo tipico:
  Cliente -> Controller -> Service -> Repository -> DataSource (DB, memoria, etc.) -> vuelve el resultado
- Por que usar DTO y ToDto():
  Para no exponer la entidad de dominio directamente y mantener contratos de API claros y estables.
- Buenas practicas:
  * Manejar validaciones y paginacion en GetAll si la lista crece.
  * Usar ProblemDetails para errores consistentes.
  * Agregar filtros/autorizacion si aplica (atributos [Authorize], etc.).
*/

```
### Editar el programa principal registrando lo realizado Program.cs
```cs

using Backend.Domain.Services;
using Backend.Domain.Services.Interfaces;
using Backend.Domain.Repositories;
using Backend.Infrastructure.Persistence.InMemory;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// DI Onion
// Domain (casos de uso)
builder.Services.AddScoped<IProductService, ProductService>(); // interfaz → implementacion

// Infrastructure (adapters tecnicos / repos)
builder.Services.AddSingleton<IProductRepository, InMemoryProductRepository>(); // o AddScoped si es EF (si el repositorio usa Entity Framework (DbContext))


var app = builder.Build();

app.UseHttpsRedirection();
app.UseSwagger();
app.UseSwaggerUI();

app.MapControllers();

app.Run();
```

### FLUJO DE TRABAJO INICIAL PARA ONION BASICO SIN BASE DE DATOS
```cs
HTTP CLIENTE REACT ASTRO → Controller (WebApi)
                            → IProductService (Domain)
                                → IProductRepository (Domain, interfaz)
                                    → ProductRepositoryInMemory / EF (Infrastructure)
                                ← Entidad de Dominio
                            ← DTO/Respuesta
HTTP CLIENTE REACT ASTRO ← HTTP

```