using Microsoft.AspNetCore.Mvc;
using ECommerce.API.DTOs;
using ECommerce.Application.Services;
using ECommerce.Infrastructure.Data;   // ✅ ADD THIS

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _auth;
    private readonly AppDbContext _context; // ✅ ADD THIS

    public AuthController(AuthService auth, AppDbContext context) // ✅ INJECT
    {
        _auth = auth;
        _context = context;
    }

    // ✅ REGISTER
    [HttpPost("register")]
    public IActionResult Register(RegisterDto dto)
    {
        // ✅ VALIDATION
        if (string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
            return BadRequest("Email and Password are required");

        if (dto.Password.Length < 6)
            return BadRequest("Password must be at least 6 characters");

        // ✅ CHECK DUPLICATE EMAIL
        var existingUser = _context.Users.FirstOrDefault(u => u.Email == dto.Email);
        if (existingUser != null)
            return BadRequest("Email already exists");

        // ✅ DEFAULT ROLE
        var role = "User";

        // 🔐 ADMIN ACCESS CONTROL
        if (!string.IsNullOrEmpty(dto.Role) && dto.Role == "Admin")
        {
            if (Request.Headers["Admin-Key"] == "mysecret123")
            {
                role = "Admin";
            }
            else
            {
                return BadRequest("Unauthorized to register as Admin");
            }
        }

        // ✅ REGISTER USER
        _auth.Register(dto.Email, dto.Password, role);

        return Ok(new { message = "User registered successfully" });
    }

    // ✅ LOGIN
    [HttpPost("login")]
    public IActionResult Login(LoginDto dto)
    {
        try
        {
            var token = _auth.Login(dto.Email, dto.Password);
            return Ok(token);
        }
        catch (Exception ex)
        {
            return Unauthorized(ex.Message);
        }
    }

}
