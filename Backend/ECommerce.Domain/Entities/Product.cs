namespace ECommerce.Domain.Entities;

public class Product
{
    public int Id { get; set; }

    public string Name { get; set; }

    public decimal Price { get; set; }

    // 🔥 ADD THIS (ERROR FIX)
    public int AdminId { get; set; }
}