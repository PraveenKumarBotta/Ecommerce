namespace ECommerce.Domain.Entities;

public class User
{
    public int Id { get; set; }
    public string Email { get; set; }
    public string PasswordHash { get; set; }
    public string Role { get; set; } = "User";

    public List<CartItem> CartItems { get; set; } = new();
    public List<Order> Orders { get; set; } = new();

}