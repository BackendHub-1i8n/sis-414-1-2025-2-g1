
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