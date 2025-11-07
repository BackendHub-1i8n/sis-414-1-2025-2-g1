namespace Backend.WebApi.Interfaces.Rest.Mapper;

using Backend.Domain.Entities;
using Backend.WebApi.Interfaces.Rest.Dto;
public static class ProductMapper
{
    public static ProductDto transformar_a_DTO(this Product p)
    {
        return new(p.Id, p.Name, p.Price);
    }

    public static Product transformar_a_entidad(this ProductCreateDto p)
    {
        return new Product { Name = p.NameBlade, Price = p.PriceLiger };
    }

    public static ProductResponseDto Tranformar_a_responseDto(Product p)
    {
        return new(p.Id, p.Name, p.Price, p.Active, p.CategoryId, p.CreatedAt, p.UpdatedAt);
    }

    public static ProductResponseUpdateDto Tranformar_a_response_update_Dto(this Product p)
    {
        return new(p.Id, p.Name, p.Price, p.UpdatedAt);
    }

}
