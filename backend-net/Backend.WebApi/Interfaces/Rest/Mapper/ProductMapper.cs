namespace Backend.WebApi.Interfaces.Rest.Mapper;

using Backend.Domain.Entities;
using Backend.WebApi.Interfaces.Rest.Dto;

public static class ProductMapper
{
    //public static ProductDto ToDto(this Product p)=> new(p.Id, p.Name, p.Price);
    public static ProductDto ToDto(this Product p)
    {
        return new(p.Id, p.Name, p.Price);
    }
}
