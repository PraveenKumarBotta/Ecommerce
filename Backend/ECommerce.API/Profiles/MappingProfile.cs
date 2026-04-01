using AutoMapper;
using ECommerce.Domain.Entities;
using ECommerce.API.DTOs;

namespace ECommerce.API.Profiles;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        // Product mappings
        CreateMap<ProductDto, Product>();
        CreateMap<Product, ProductResponseDto>();

        // Cart
        CreateMap<CartDto, CartItem>();

        // Order
        CreateMap<Order, OrderResponseDto>();
    }
}