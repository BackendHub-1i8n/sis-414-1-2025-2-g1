
using Backend.Domain.Services;
using Backend.Domain.Services.Interfaces;
using Backend.Domain.Repositories;
using Backend.Infrastructure.Persistence;
using Backend.WebApi.Interfaces.Filters;
using Microsoft.EntityFrameworkCore;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers(opts =>
{
    // orden: primero validacion, luego excepciones y envoltura de resultado
    opts.Filters.Add<ModelValidationFilter>();
    opts.Filters.Add<GlobalExceptionFilter>();
    opts.Filters.Add<EnvelopeResultFilter>();
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(opt =>
{
    var cs = builder.Configuration.GetConnectionString("Postgres");
    opt.UseNpgsql(cs, npg => npg.MigrationsAssembly("Backend.Infrastructure"));
    opt.UseSnakeCaseNamingConvention();
});


//DI ONION
//PRODUCTO
builder.Services.AddScoped<IProductRepository, ProductRepositoryEf>();
builder.Services.AddScoped<IProductService, ProductService>();
//CATEGORIA
builder.Services.AddScoped<ICategorieRepository, CategorieRepositoryEf>();
builder.Services.AddScoped<ICategorieService, CategorieService>();

//builder.Services.AddSingleton<IProductRepository, InMemoryProductRepository>();


// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
var app = builder.Build();

app.UseHttpsRedirection();
app.UseSwagger();
app.UseSwaggerUI();

app.MapControllers();

app.Run();
