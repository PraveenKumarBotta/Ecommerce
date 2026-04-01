using System;
using System.Collections.Generic;

namespace ECommerce.Domain.Entities;

// ✅ ENUM (PRO)
public enum OrderStatus
{
    Pending = 0,
    Confirmed = 1,
    Cancelled = 2
}

public class Order
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User User { get; set; }

    public decimal TotalAmount { get; set; }

    // 🔥 ADD THIS (ERROR FIX)
    public OrderStatus Status { get; set; } = OrderStatus.Pending;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public List<OrderItem> Items { get; set; } = new List<OrderItem>();
}