using Microsoft.AspNetCore.Mvc;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Entities;

[ApiController]
[Route("api/cart")]
public class CartController : ControllerBase
{
    private readonly AppDbContext _context;

    public CartController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_context.CartItems.ToList());
    }

    [HttpPost]
    public IActionResult Add(CartItem item)
    {
        _context.CartItems.Add(item);
        _context.SaveChanges();
        return Ok();
    }
}