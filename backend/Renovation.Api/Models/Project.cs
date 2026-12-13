namespace Renovation.Api.Models;

public sealed class Project
{
    public Guid Id { get; set; }
    public required string Title { get; set; }
    public required string Category { get; set; }
    public required string Location { get; set; }
    public required string Area { get; set; }
    public required string Duration { get; set; }
    public required string ImageUrl { get; set; }
    public required string Description { get; set; }
    public bool Featured { get; set; }
}
