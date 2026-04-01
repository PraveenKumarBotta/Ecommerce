using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using ECommerce.Infrastructure.Data;

[ApiController]
[Route("api/admin")]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{
    private readonly AppDbContext _context;

    public AdminController(AppDbContext context)
    {
        _context = context;
    }

    // ✅ ALL USERS WHO PLACED ORDERS
    [HttpGet("users")]
    public IActionResult GetUsers()
    {
        var userIds = _context.Orders
            .Select(o => o.UserId)
            .Distinct()
            .ToList();

        var users = _context.Users
            .Where(u => userIds.Contains(u.Id))
            .Select(u => new
            {
                u.Id,
                u.Email,
                u.Role
            })
            .ToList();

        return Ok(users);
    }

    // ✅ ALL ORDERS
    [HttpGet("orders")]
    public IActionResult GetOrders()
    {
        var orders = _context.Orders
            .Include(o => o.User)
            .Select(o => new
            {
                o.Id,
                o.TotalAmount,
                UserEmail = o.User.Email,
                o.UserId
            })
            .ToList();

        return Ok(orders);
    }

    // ✅ DASHBOARD STATS
    [HttpGet("stats")]
    public IActionResult GetStats()
    {
        var users = _context.Users.Count();
        var products = _context.Products.Count();
        var orders = _context.Orders.Count();

        return Ok(new
        {
            users,
            products,
            orders
        });
    }
    [HttpGet("all-users")]
public IActionResult GetAllUsers()
{
    var users = _context.Users
        .Where(u => u.Role == "User") // ✅ only normal users
        .Select(u => new
        {
            u.Id,
            u.Email,
            u.Role
        })
        .ToList();

    return Ok(users);
}
}