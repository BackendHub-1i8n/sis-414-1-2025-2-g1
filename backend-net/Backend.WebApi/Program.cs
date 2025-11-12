

using Backend.Domain.Services;
using Backend.Domain.Services.Interfaces;
using Backend.Domain.Repositories;
using Backend.Infrastructure.Persistence;
using Backend.WebApi.Interfaces.Filters;
using Microsoft.EntityFrameworkCore;

using Backend.Infrastructure.Security;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers(opts =>
{
    // orden: primero validacion, luego excepciones y envoltura de resultado
    opts.Filters.Add<ModelValidationFilter>();
    opts.Filters.Add<GlobalExceptionFilter>();
    opts.Filters.Add<EnvelopeResultFilter>();
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Example API", Version = "v1" });
    c.AddSecurityDefinition("Bearer", new()
    {
        Name = "Authorization",
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Description = "Introduce: Bearer {tu_token_jwt}"
    });
    c.AddSecurityRequirement(new()
    {
        {
            new() { Reference = new() { Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme, Id = "Bearer" }},
            Array.Empty<string>()
        }
    });
});


builder.Services.AddDbContext<AppDbContext>(opt =>
{
    var cs = builder.Configuration.GetConnectionString("Postgres");
    opt.UseNpgsql(cs, npg => npg.MigrationsAssembly("Backend.Infrastructure"));
    opt.UseSnakeCaseNamingConvention();
});

builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));
builder.Services.AddHttpContextAccessor();


//DI ONION
//PRODUCTO
builder.Services.AddScoped<IProductRepository, ProductRepositoryEf>();
builder.Services.AddScoped<IProductService, ProductService>();
//CATEGORIA
builder.Services.AddScoped<ICategorieRepository, CategorieRepositoryEf>();
builder.Services.AddScoped<ICategorieService, CategorieService>();
//USUARIOS
builder.Services.AddScoped<IUserRepository, UserRepositoryEf>();
builder.Services.AddScoped<IUserService, UserService>();
//AUTENTICACION
builder.Services.AddScoped<IAuthService, AuthService>();
//USUARIO AUTENTICADO
builder.Services.AddScoped<ICurrentUser, CurrentUser>();
//TOKEN
builder.Services.AddScoped<IJwtTokenService, JwtTokenService>();
builder.Services.AddScoped<IPasswordHasher, BCryptPasswordHasher>();

// Auth
var jwtSection = builder.Configuration.GetSection("Jwt").Get<JwtOptions>()!;
var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSection.Secret));

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(opts =>
    {
        opts.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateIssuerSigningKey = true,
            ValidateLifetime = true,
            ValidIssuer = jwtSection.Issuer,
            ValidAudience = jwtSection.Audience,
            IssuerSigningKey = key,
            ClockSkew = TimeSpan.Zero
        };
    });


builder.Services.AddAuthorization();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
var app = builder.Build();

app.UseHttpsRedirection();
app.UseSwagger();
app.UseSwaggerUI();
app.UseAuthentication(); // antes de Authorization
app.UseAuthorization();
app.MapControllers();

app.Run();
