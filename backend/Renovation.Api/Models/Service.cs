namespace Renovation.Api.Models;

public sealed class Service
{
    public Guid Id { get; set; }
    public required string Slug { get; set; }
    public required string Title { get; set; }
    public required string Category { get; set; }
    public required string Description { get; set; }
    public decimal PriceFrom { get; set; }
    public required string Duration { get; set; }
    public required string Icon { get; set; }
    public bool Featured { get; set; }
}
