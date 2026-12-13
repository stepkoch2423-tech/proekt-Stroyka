namespace Renovation.Api.Models;

public sealed class Tender
{
    public Guid Id { get; set; }
    public required string Title { get; set; }
    public required string Category { get; set; }
    public required string PropertyType { get; set; }
    public required string Location { get; set; }
    public required string Area { get; set; }
    public decimal BudgetFrom { get; set; }
    public decimal BudgetTo { get; set; }
    public required string Description { get; set; }
    public DateTime Deadline { get; set; }
    public TenderStatus Status { get; set; } = TenderStatus.Open;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<TenderBid> Bids { get; set; } = [];
}
