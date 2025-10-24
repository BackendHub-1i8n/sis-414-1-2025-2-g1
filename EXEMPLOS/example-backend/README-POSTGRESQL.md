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
│  └─ Repositories/
├─ Backend.Infrastructure/
│  ├─ Persistence/
│  │  └─ AppDbContext.cs
│  └─ Services/
└─ Backend.WebApi/  (WebApi)
   └─ Interfaces/
      └─ Rest/
         ├─ Controller/
         └─ Dto/
         └─ Mapper/
```

#### Agrega referencias de capas (WebApi -> Domain/Infrastructure, Infrastructure -> Domain) y ahora con la BASE DE DATOS con EF Core (Entity Framework Core) es un ORM (Object–Relational Mapper) de Microsoft para .NET.


```sh
dotnet add Backend.Infrastructure package Microsoft.EntityFrameworkCore
dotnet add Backend.Infrastructure package Npgsql.EntityFrameworkCore.PostgreSQL
dotnet add Backend.Infrastructure package Microsoft.Extensions.Logging.Abstractions
dotnet add Backend.Infrastructure reference Backend.Domain
dotnet add Backend.WebApi reference Backend.Domain
dotnet add Backend.WebApi reference Backend.Infrastructure
dotnet add Backend.WebApi package Microsoft.EntityFrameworkCore.Design
dotnet add Backend.Infrastructure package EFCore.NamingConventions

```

#### Herramientas EF

```sh
dotnet tool install --global dotnet-ef
dotnet-ef --version
```

## Creando el codigo base
Se debe seguir el siguiente orden en la creacion de archivos para poder poner en practica la estructura que acabamos de crear

1.- Domain: Entidad → Repositorio (interface) → Servicio (interface) -> Servicio (Implementacion).

2.- Infrastructure: Persistencia (implementacion).

3.- WebApi: DTO → Mapper → Controller → Registro en DI.

Regla practica: avanza de adentro hacia afuera (Domain → Infrastructure → WebApi) y compila entre etapas para detectar roturas temprano.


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

  // CreatedAt: fecha de creacion del producto en UTC
  // - DateTime: marca temporal
  // - UtcNow: usar UTC evita problemas entre zonas horarias
  // - Puedes complementar con default en BD (ej: now()) para redundancia
  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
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

*/
```
### Creamos el servicio en /Backend.Domain/Repositories/Services/Interfaces/IProductService.cs
```cs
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

```
### Creamos el servicio en /Backend.Infrastructure/Persistence/ProductService.cs
```cs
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


```
### Creamos la persistencia en /Backend.Infrastructure/Persistence/AppDbContext DbContext: unidad de trabajo de EF Core
```cs
using Backend.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

// DbContext: unidad de trabajo de EF Core, administra el ciclo de vida y el seguimiento de entidades
public class AppDbContext : DbContext
{
    // Constructor: recibe opciones configuradas (cadena de conexion, proveedor, etc.)
    // - options: las inyecta el contenedor en Program.cs (UseNpgsql, UseSqlServer, etc.)
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    // DbSet: representa la tabla/logical set de Product
    // - expresion => Set<Product>() evita campo respaldado y usa el set del contexto
    public DbSet<Product> Products => Set<Product>();

    // Configuracion del modelo via Fluent API
    // - OnModelCreating: punto central para mapear entidades a tablas/columnas e indices
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(b =>
        {
            // Tabla fisica: products (snake_case)
            b.ToTable("products");

            // Clave primaria
            b.HasKey(p => p.Id);

            // Mapeo de columnas con nombres explicitos
            b.Property(p => p.Id).HasColumnName("id");

            // Name: requerido y con longitud maxima
            b.Property(p => p.Name)
             .HasColumnName("name")
             .IsRequired()
             .HasMaxLength(200);

            // Price: precision decimal adecuada para dinero
            // - 18,2 es un estandar comun (hasta 16 enteros y 2 decimales)
            b.Property(p => p.Price)
             .HasColumnName("price")
             .HasPrecision(18, 2);

            // CreatedAt: fecha de creacion con valor por defecto en BD
            // - now() es funcion de Postgres; si cambias de proveedor ajusta esta expresion
            // - nota: si la app setea DateTime.UtcNow y la BD tambien pone now(), prevalece el valor enviado por la app
            b.Property(p => p.CreatedAt)
             .HasColumnName("created_at")
             .HasDefaultValueSql("now()");

            // Indice por nombre para acelerar busquedas por Name
            // - considera Unique si el dominio requiere nombres unicos
            b.HasIndex(p => p.Name);
        });
    }
}
```

### Creamos la persistencia en /Backend.Infrastructure/Persistence/ProductRepositoryEf.cs para el crud de producto
```sh
using Backend.Domain.Entities;
using Backend.Domain.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Backend.Infrastructure.Persistence;

// -----------------------------------------------------------------------------
// ProductRepositoryEf
// Repositorio concreto para Product usando EF Core.
// - Patrón Repositorio: aísla acceso a datos de la capa de dominio.
// - Unidad de trabajo: NO guarda de inmediato; debes llamar a SaveChangesAsync().
// - Lecturas: usan AsNoTracking() para mejorar rendimiento en consultas GET.
// - Cancelación: todos los métodos aceptan CancellationToken.
// -----------------------------------------------------------------------------
public class ProductRepositoryEf : IProductRepository
{
    private readonly AppDbContext _db;

    // Inyecta el DbContext configurado en Startup/Program (AddDbContext).
    public ProductRepositoryEf(AppDbContext db) => _db = db;

    // -------------------------------------------------------------------------
    // InsertAsync
    // Agrega la entidad al Change Tracker para INSERT en la próxima llamada a
    // SaveChangesAsync(). No ejecuta INSERT en este momento.
    //
    // Uso típico:
    //   await repo.InsertAsync(product, ct);
    //   await repo.SaveChangesAsync(ct);
    // -------------------------------------------------------------------------
    public async Task<Product> InsertAsync(Product product, CancellationToken ct = default)
    {
        await _db.Products.AddAsync(product, ct); // adjunta en estado Added
        return product;                            // devuelve la entidad adjunta
    }

    // -------------------------------------------------------------------------
    // GetAllAsync
    // Devuelve todos los productos, ordenados por fecha de creación (desc).
    // AsNoTracking(): evita que EF haga seguimiento -> mejor performance en lecturas.
    // Ideal para listados/paginación (agregar Take/Skip si se requiere).
    // -------------------------------------------------------------------------
    public async Task<IReadOnlyList<Product>> GetAllAsync(CancellationToken ct = default)
        => await _db.Products
            .AsNoTracking()                       // solo lectura
            .OrderByDescending(p => p.CreatedAt)  // los más recientes primero
            .ToListAsync(ct);

    // -------------------------------------------------------------------------
    // GetByIdAsync
    // Busca por Id en modo solo lectura (AsNoTracking).
    // Si luego vas a MODIFICAR la entidad, recupérala SIN AsNoTracking o adjúntala:
    //   _db.Attach(entity); _db.Entry(entity).State = EntityState.Modified;
    // -------------------------------------------------------------------------
    public Task<Product?> GetByIdAsync(Guid id, CancellationToken ct = default)
        => _db.Products
            .AsNoTracking()                       // solo lectura
            .FirstOrDefaultAsync(p => p.Id == id, ct);

    // -------------------------------------------------------------------------
    // DeleteByIdAsync
    // Intenta localizar la entidad con tracking y marcarla para eliminación.
    // No ejecuta DELETE inmediato; requiere SaveChangesAsync().
    // Retorna true si la encontró y marcó para borrar; false si no existe.
    // -------------------------------------------------------------------------
    public async Task<bool> DeleteByIdAsync(Guid id, CancellationToken ct = default)
    {
        // Usamos tracking (sin AsNoTracking) para poder eliminarla del contexto.
        var tracked = await _db.Products.FirstOrDefaultAsync(p => p.Id == id, ct);
        if (tracked is null) return false;

        _db.Products.Remove(tracked); // estado Deleted
        return true;
    }

    // -------------------------------------------------------------------------
    // SaveChangesAsync
    // Confirma en la base de datos todos los cambios pendientes (INSERT/UPDATE/DELETE).
    // Debe orquestarse desde la capa de aplicación/servicio para agrupar operaciones.
    // Devuelve la cantidad de filas afectadas.
    // -------------------------------------------------------------------------
    public Task<int> SaveChangesAsync(CancellationToken ct = default)
        => _db.SaveChangesAsync(ct);
}

```

### Creamos el dto (data transfer object) en /Backend.WebApi/Rest/Dto/ProductDto.cs
```cs
using System.ComponentModel.DataAnnotations;

namespace Backend.WebApi.Interfaces.Rest.Dto;

// -----------------------------------------------------------------------------
// ✅ REGLA IMPORTANTE PARA RECORDS CON PRIMARY CONSTRUCTOR:
// Las DataAnnotations deben ir en LOS PARÁMETROS del constructor primario.
// Si las pones como atributos de propiedades, ASP.NET Core las ignorará y
// verás el error:
//   "Record type 'X' has validation metadata defined on property 'Y' that will be ignored..."
// -----------------------------------------------------------------------------


// -----------------------------------------------------------------------------
// ProductCreateDto
// - Usado en POST /products
// - Valida que Name no sea vacío y que Price sea decimal > 0.
// - Para decimal siempre usa Range(typeof(decimal), ...) para evitar conversiones implícitas.
// -----------------------------------------------------------------------------
public sealed record ProductCreateDto(
    // Nombre obligatorio y con al menos 1 carácter.
    // No uses [Required] en string con nullables desactivados si no quieres permitir null.
    // Aquí sirve para validación semántica (no vacío).
    [Required, MinLength(1)]
    string Name,

    // Precio mínimo 0.01; el máximo es decimal.MaxValue expresado como string.
    // Nota: Usa la sobrecarga con typeof(decimal); evita la versión genérica de Range.
    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal Price
);

// -----------------------------------------------------------------------------
// ProductUpdateDto (opcional)
// - Útil para PUT/PATCH. Aquí asumimos que ambos campos son requeridos.
// - Si quisieras PATCH parcial, usa tipos anulables y valida en servicio.
// -----------------------------------------------------------------------------
public sealed record ProductUpdateDto(
    [Required, MinLength(1)]
    string Name,

    [Range(typeof(decimal), "0.01", "79228162514264337593543950335")]
    decimal Price
);

// -----------------------------------------------------------------------------
// ProductResponseDto
// - Es el DTO de salida estándar en respuestas 200/201.
// -----------------------------------------------------------------------------
public sealed record ProductResponseDto(Guid Id, string Name, decimal Price, DateTime CreatedAt);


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

  public static ProductResponseDto ToResponseDto(Product p)
=> new(p.Id, p.Name, p.Price, p.CreatedAt);
}


/*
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
using Backend.Domain.Services.Interfaces;                 // IProductService: capa de servicios con logica de negocio
using Backend.WebApi.Interfaces.Rest.Dto;      // ProductDto: modelo que se expone por la API
using Backend.WebApi.Interfaces.Rest.Mappers;  // Extension ToDto(): convierte entidad Product a ProductDto

namespace Backend.WebApi.Interfaces.Rest.Controller; // Namespace: agrupa controladores REST de la WebApi

[ApiController] //: activa comportamientos de API (validacion automatica, binding, respuestas 400, etc.)
[Route("api/[controller]")] //: ruta base; [controller] se reemplaza por el nombre "Products" del controlador
public sealed class ProductsController(IProductService service) : ControllerBase
{

  // POST api/products  → insertar
  [HttpPost]
  public async Task<ActionResult<ProductResponseDto>> Create([FromBody] ProductCreateDto dto, CancellationToken ct)
  {
    var product = await service.CreateAsync(dto.Name, dto.Price, ct);
    var resp = ProductMapper.ToDto(product);
    return CreatedAtAction(nameof(GetById), new { id = resp.Id }, resp);
  }

  // GET api/products → listar todo
  [HttpGet]
  public async Task<ActionResult<IEnumerable<ProductResponseDto>>> GetAll(CancellationToken ct)
  {
    var items = await service.ListAsync(ct);
    return Ok(items.Select(ProductMapper.ToDto));
  }

  // GET api/products/{id} → listar uno
  [HttpGet("{id:guid}")]
  public async Task<ActionResult<ProductResponseDto>> GetById(Guid id, CancellationToken ct)
  {
    var item = await service.GetAsync(id, ct);
    if (item is null) return NotFound();
    return Ok(ProductMapper.ToDto(item));
  }

  // DELETE api/products/{id} → eliminar uno
  [HttpDelete("{id:guid}")]
  public async Task<ActionResult> Delete(Guid id, CancellationToken ct)
  {
    var ok = await service.DeleteAsync(id, ct);
    return ok ? NoContent() : NotFound();
  }
}


/*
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
using Backend.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(opt =>
{
    var cs = builder.Configuration.GetConnectionString("Postgres");
    opt.UseNpgsql(cs, npg => npg.MigrationsAssembly("Backend.Infrastructure"));
    opt.UseSnakeCaseNamingConvention();
});

// DI Onion
// Domain (casos de uso)
// builder.Services.AddScoped<IProductService, ProductService>(); // interfaz → implementacion
// Infrastructure (adapters tecnicos / repos)
//builder.Services.AddSingleton<IProductRepository, InMemoryProductRepository>(); // o AddScoped si es EF (si el repositorio usa Entity Framework (DbContext))
builder.Services.AddScoped<IProductRepository, ProductRepositoryEf>();
builder.Services.AddScoped<IProductService, ProductService>();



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