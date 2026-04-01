using ECommerce.Domain.Entities;
using ECommerce.Infrastructure.Data;
using Microsoft.Extensions.Configuration;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace ECommerce.Application.Services;

public class AuthService
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _config;

    public AuthService(AppDbContext context, IConfiguration config)
    {
        _context = context;
        _config = config;
    }

   public void Register(string email, string password, string role)
{
    var user = new User
    {
        Email = email,
        PasswordHash = BCrypt.Net.BCrypt.HashPassword(password),
        Role = role
    };

    _context.Users.Add(user);
    _context.SaveChanges();
}
  public string Login(string email, string password)
{
    var user = _context.Users.FirstOrDefault(u => u.Email == email);

    
    if (user == null)
        throw new Exception("Invalid email or password");

    if (!BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
        throw new Exception("Invalid email or password");

   
   var claims = new[]
{
    new Claim(ClaimTypes.Email, user.Email),
    new Claim("role", user.Role) // ✅ FIX
};

    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    var token = new JwtSecurityToken(
        issuer: _config["Jwt:Issuer"],
        claims: claims,
        expires: DateTime.Now.AddHours(2),
        signingCredentials: creds
    );

    return new JwtSecurityTokenHandler().WriteToken(token);
}
}