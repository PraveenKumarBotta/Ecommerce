using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Entities;

[ApiController]
[Route("api/orders")]
[Authorize]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrdersController(AppDbContext context)
    {
        _context = context;
    }

   [HttpPost]
public IActionResult CreateOrder([FromBody] CreateOrderDto dto)
{
    try
    {
        var email = User.FindFirst(ClaimTypes.Email)?.Value;

        var user = _context.Users.FirstOrDefault(u => u.Email == email);
        if (user == null)
            return Unauthorized();

        var product = _context.Products.FirstOrDefault(p => p.Id == dto.ProductId);
        if (product == null)
            return NotFound("Product not found");

        var order = new Order
        {
            UserId = user.Id,
            TotalAmount = product.Price,
            Status = OrderStatus.Pending,
            CreatedAt = DateTime.UtcNow,
            Items = new List<OrderItem>()
        };

        var item = new OrderItem
        {
            ProductId = product.Id,
            Quantity = 1,
            Price = product.Price
        };

        order.Items.Add(item);

        _context.Orders.Add(order);
        _context.SaveChanges();

        return Ok(new { message = "Order placed successfully" });
    }
    catch (Exception ex)
    {
        return StatusCode(500, ex.Message); // 🔥 will show real error
    }
}
   [HttpGet]
public IActionResult GetOrders()
{
    var email = User.FindFirst(ClaimTypes.Email)?.Value;
    var user = _context.Users.FirstOrDefault(u => u.Email == email);

    if (user == null)
        return Unauthorized();

    var ordersQuery = _context.Orders
        .Include(o => o.User)
        .Include(o => o.Items)
        .ThenInclude(i => i.Product)
        .AsQueryable();

    // 👑 ADMIN → see all orders
    if (user.Role == "Admin")
    {
        var orders = ordersQuery
            .Select(o => new
            {
                id = o.Id,
                status = o.Status.ToString(), // ✅ FIX ENUM
                price = o.TotalAmount,
                userEmail = o.User.Email,
                productName = o.Items.Select(i => i.Product.Name).FirstOrDefault(),
                adminEmail = "You" // or fetch if needed
            })
            .ToList();

        return Ok(orders);
    }

    var userOrders = ordersQuery
    .Where(o => o.UserId == user.Id)
    .Select(o => new
    {
        id = o.Id,
        status = o.Status.ToString(),
        price = o.TotalAmount,
        productName = o.Items.Select(i => i.Product.Name).FirstOrDefault(),

        // ✅ FIXED ADMIN EMAIL
        adminEmail = _context.Users
            .Where(u => u.Role == "Admin")
            .Select(u => u.Email)
            .FirstOrDefault()
    })
    .ToList();

    return Ok(userOrders);
}

  [HttpPut("{id}")]
[Authorize(Roles = "Admin")]
public IActionResult UpdateOrderStatus(int id, [FromBody] UpdateOrderDto dto)
{
    var order = _context.Orders.FirstOrDefault(o => o.Id == id);

    if (order == null)
        return NotFound("Order not found");

    // ✅ VALIDATION
    if (string.IsNullOrEmpty(dto.Status))
        return BadRequest("Status is required");

    // ✅ CONVERT STRING → ENUM
    if (!Enum.TryParse(dto.Status, true, out OrderStatus status))
        return BadRequest("Invalid status");

    order.Status = status;

    _context.SaveChanges();

    return Ok(new { message = "Order updated successfully" });
}
}