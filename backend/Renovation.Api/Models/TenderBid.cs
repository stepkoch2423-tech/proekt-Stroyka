namespace Renovation.Api.Models;

public sealed class TenderBid
{
    public Guid Id { get; set; }
    public Guid TenderId { get; set; }
    public Tender? Tender { get; set; }
    public required string CompanyName { get; set; }
    public required string ContactName { get; set; }
    public required string Email { get; set; }
    public required string Phone { get; set; }
    public decimal Amount { get; set; }
    public required string Message { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
