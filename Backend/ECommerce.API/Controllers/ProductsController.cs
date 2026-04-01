using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using ECommerce.Infrastructure.Data;
using ECommerce.Domain.Entities;
using ECommerce.API.DTOs;

namespace ECommerce.API.Controllers
{
    [ApiController]
    [Route("api/products")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        // ✅ GET PRODUCTS
        [HttpGet]
        public IActionResult GetProducts()
        {
            try
            {
                var products = _context.Products
                    .Select(p => new
                    {
                        p.Id,
                        p.Name,
                        p.Price
                    })
                    .ToList();

                return Ok(products);
            }
            catch (Exception ex)
            {
                Console.WriteLine("GET ERROR: " + ex.Message);
                return StatusCode(500, ex.Message);
            }
        }

        // ✅ CREATE PRODUCT (ADMIN ONLY)
        [Authorize]
        [HttpPost]
        public IActionResult CreateProduct([FromBody] ProductDto dto)
        {
            try
            {
                var role = User.Claims
                    .FirstOrDefault(c => c.Type.Contains("role"))?.Value;

                if (role != "Admin")
                    return Forbid("Only admin can create product");

                if (dto == null || string.IsNullOrWhiteSpace(dto.Name) || dto.Price <= 0)
                    return BadRequest("Invalid data");

                var product = new Product
                {
                    Name = dto.Name,
                    Price = dto.Price
                };

                _context.Products.Add(product);
                _context.SaveChanges();

                return Ok(product);
            }
            catch (Exception ex)
            {
                Console.WriteLine("CREATE ERROR: " + ex.Message);
                return StatusCode(500, ex.Message);
            }
        }

        // ✅ UPDATE PRODUCT
        [Authorize]
        [HttpPut("{id}")]
        public IActionResult UpdateProduct(int id, [FromBody] ProductDto dto)
        {
            try
            {
                var role = User.Claims
                    .FirstOrDefault(c => c.Type.Contains("role"))?.Value;

                if (role != "Admin")
                    return Forbid();

                var product = _context.Products.FirstOrDefault(p => p.Id == id);

                if (product == null)
                    return NotFound();

                product.Name = dto.Name;
                product.Price = dto.Price;

                _context.SaveChanges();

                return Ok(product);
            }
            catch (Exception ex)
            {
                Console.WriteLine("UPDATE ERROR: " + ex.Message);
                return StatusCode(500, ex.Message);
            }
        }

        // ✅ DELETE PRODUCT
        [Authorize]
        [HttpDelete("{id}")]
        public IActionResult DeleteProduct(int id)
        {
            try
            {
                var role = User.Claims
                    .FirstOrDefault(c => c.Type.Contains("role"))?.Value;

                if (role != "Admin")
                    return Forbid();

                var product = _context.Products.FirstOrDefault(p => p.Id == id);

                if (product == null)
                    return NotFound();

                _context.Products.Remove(product);
                _context.SaveChanges();

                return Ok(new { message = "Deleted successfully" });
            }
            catch (Exception ex)
            {
                Console.WriteLine("DELETE ERROR: " + ex.Message);
                return StatusCode(500, ex.Message);
            }
        }
    }
}