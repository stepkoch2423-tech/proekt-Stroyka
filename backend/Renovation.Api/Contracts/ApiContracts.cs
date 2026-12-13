using System.ComponentModel.DataAnnotations;
using Renovation.Api.Models;

namespace Renovation.Api.Contracts;

public sealed record CreateLeadRequest(
    [property: Required, StringLength(80)] string Name,
    [property: Required, StringLength(30)] string Phone,
    [property: EmailAddress, StringLength(160)] string? Email,
    [property: Required, StringLength(80)] string ServiceType,
    [property: StringLength(1000)] string? Message);

public sealed record CreateTenderRequest(
    [property: Required, StringLength(120)] string Title,
    [property: Required, StringLength(80)] string Category,
    [property: Required, StringLength(50)] string PropertyType,
    [property: Required, StringLength(120)] string Location,
    [property: Required, StringLength(30)] string Area,
    [property: Range(0, 100_000_000)] decimal BudgetFrom,
    [property: Range(0, 100_000_000)] decimal BudgetTo,
    [property: Required, StringLength(3000)] string Description,
    DateTime Deadline);

public sealed record CreateBidRequest(
    [property: Required, StringLength(160)] string CompanyName,
    [property: Required, StringLength(80)] string ContactName,
    [property: Required, EmailAddress, StringLength(160)] string Email,
    [property: Required, StringLength(30)] string Phone,
    [property: Range(1, 100_000_000)] decimal Amount,
    [property: Required, StringLength(1500)] string Message);

public sealed record ServiceDto(Guid Id, string Slug, string Title, string Category, string Description, decimal PriceFrom, string Duration, string Icon, bool Featured);
public sealed record ProjectDto(Guid Id, string Title, string Category, string Location, string Area, string Duration, string ImageUrl, string Description, bool Featured);
public sealed record TenderDto(Guid Id, string Title, string Category, string PropertyType, string Location, string Area, decimal BudgetFrom, decimal BudgetTo, string Description, DateTime Deadline, TenderStatus Status, DateTime CreatedAt, int BidCount);
public sealed record TenderDetailsDto(Guid Id, string Title, string Category, string PropertyType, string Location, string Area, decimal BudgetFrom, decimal BudgetTo, string Description, DateTime Deadline, TenderStatus Status, DateTime CreatedAt, IReadOnlyList<BidDto> Bids);
public sealed record BidDto(Guid Id, string CompanyName, string ContactName, decimal Amount, string Message, DateTime CreatedAt);
