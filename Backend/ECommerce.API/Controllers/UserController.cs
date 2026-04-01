using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using ECommerce.Infrastructure.Data;
using BCrypt.Net;

[ApiController]
[Route("api/user")]
[Authorize]
public class UserController : ControllerBase
{
    private readonly AppDbContext _context;

    public UserController(AppDbContext context)
    {
        _context = context;
    }

    // ✅ GET PROFILE
    [HttpGet("profile")]
    public IActionResult GetProfile()
    {
        var email = User.FindFirst(ClaimTypes.Email)?.Value;

        if (email == null)
            return Unauthorized();

        var user = _context.Users.FirstOrDefault(u => u.Email == email);

        if (user == null)
            return NotFound("User not found");

        return Ok(new
        {
            email = user.Email,
            role = user.Role
        });
    }

    // ✅ UPDATE PROFILE
    [HttpPut("profile")]
    public IActionResult UpdateProfile([FromBody] UpdateProfileDto dto)
    {
        var email = User.FindFirst(ClaimTypes.Email)?.Value;

        if (email == null)
            return Unauthorized();

        var user = _context.Users.FirstOrDefault(u => u.Email == email);

        if (user == null)
            return NotFound("User not found");

        // ✅ VALIDATION
        if (string.IsNullOrWhiteSpace(dto.Email))
            return BadRequest("Email is required");

        if (!string.IsNullOrEmpty(dto.Password) && dto.Password.Length < 6)
            return BadRequest("Password must be at least 6 characters");

        // ✅ DUPLICATE EMAIL CHECK
        if (_context.Users.Any(u => u.Email == dto.Email && u.Id != user.Id))
            return BadRequest("Email already taken");

        user.Email = dto.Email;

        if (!string.IsNullOrEmpty(dto.Password))
        {
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);
        }

        _context.SaveChanges();

        return Ok(new { message = "Profile updated successfully" });
    }
}