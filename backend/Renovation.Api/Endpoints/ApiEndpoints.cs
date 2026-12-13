using Microsoft.EntityFrameworkCore;
using Renovation.Api.Contracts;
using Renovation.Api.Data;
using Renovation.Api.Models;

namespace Renovation.Api.Endpoints;

public static class ApiEndpoints
{
    public static void MapRenovationEndpoints(this IEndpointRouteBuilder app)
    {
        var api = app.MapGroup("/api");

        api.MapGet("/services", async (AppDbContext db, string? category, string? search) =>
        {
            var query = db.Services.AsNoTracking().AsQueryable();
            if (!string.IsNullOrWhiteSpace(category)) query = query.Where(x => x.Category == category);
            if (!string.IsNullOrWhiteSpace(search)) query = query.Where(x => x.Title.Contains(search) || x.Description.Contains(search));
            return Results.Ok(await query.OrderByDescending(x => x.Featured).ThenBy(x => x.Title).Select(x => new ServiceDto(x.Id, x.Slug, x.Title, x.Category, x.Description, x.PriceFrom, x.Duration, x.Icon, x.Featured)).ToListAsync());
        });

        api.MapGet("/services/{slug}", async (AppDbContext db, string slug) =>
        {
            var item = await db.Services.AsNoTracking().FirstOrDefaultAsync(x => x.Slug == slug);
            return item is null ? Results.NotFound() : Results.Ok(new ServiceDto(item.Id, item.Slug, item.Title, item.Category, item.Description, item.PriceFrom, item.Duration, item.Icon, item.Featured));
        });

        api.MapGet("/projects", async (AppDbContext db, string? category) =>
        {
            var query = db.Projects.AsNoTracking().AsQueryable();
            if (!string.IsNullOrWhiteSpace(category)) query = query.Where(x => x.Category == category);
            return Results.Ok(await query.OrderByDescending(x => x.Featured).ThenByDescending(x => x.Title).Select(x => new ProjectDto(x.Id, x.Title, x.Category, x.Location, x.Area, x.Duration, x.ImageUrl, x.Description, x.Featured)).ToListAsync());
        });

        api.MapGet("/tenders", async (AppDbContext db, string? category, TenderStatus? status) =>
        {
            var query = db.Tenders.AsNoTracking().AsQueryable();
            if (!string.IsNullOrWhiteSpace(category)) query = query.Where(x => x.Category == category);
            query = query.Where(x => status == null ? x.Status == TenderStatus.Open : x.Status == status);
            return Results.Ok(await query.OrderByDescending(x => x.CreatedAt).Select(x => new TenderDto(x.Id, x.Title, x.Category, x.PropertyType, x.Location, x.Area, x.BudgetFrom, x.BudgetTo, x.Description, x.Deadline, x.Status, x.CreatedAt, x.Bids.Count)).ToListAsync());
        });

        api.MapGet("/tenders/{id:guid}", async (AppDbContext db, Guid id) =>
        {
            var item = await db.Tenders.AsNoTracking().Include(x => x.Bids).FirstOrDefaultAsync(x => x.Id == id);
            if (item is null) return Results.NotFound();
            return Results.Ok(new TenderDetailsDto(item.Id, item.Title, item.Category, item.PropertyType, item.Location, item.Area, item.BudgetFrom, item.BudgetTo, item.Description, item.Deadline, item.Status, item.CreatedAt, item.Bids.OrderByDescending(x => x.CreatedAt).Select(x => new BidDto(x.Id, x.CompanyName, x.ContactName, x.Amount, x.Message, x.CreatedAt)).ToList()));
        });

        api.MapPost("/leads", async (AppDbContext db, CreateLeadRequest request) =>
        {
            var validation = Validate(request);
            if (validation is not null) return Results.ValidationProblem(validation);
            var lead = new Lead { Id = Guid.NewGuid(), Name = request.Name.Trim(), Phone = request.Phone.Trim(), Email = request.Email?.Trim(), ServiceType = request.ServiceType.Trim(), Message = request.Message?.Trim() };
            db.Leads.Add(lead);
            await db.SaveChangesAsync();
            return Results.Created($"/api/leads/{lead.Id}", new { lead.Id, message = "Заявка принята" });
        });

        api.MapPost("/tenders", async (AppDbContext db, CreateTenderRequest request) =>
        {
            var validation = Validate(request);
            if (request.BudgetTo < request.BudgetFrom)
            {
                validation ??= new Dictionary<string, string[]>();
                validation["BudgetTo"] = ["Верхняя граница бюджета должна быть больше нижней."];
            }
            if (request.Deadline.Date <= DateTime.UtcNow.Date)
            {
                validation ??= new Dictionary<string, string[]>();
                validation["Deadline"] = ["Укажите будущую дату завершения приёма откликов."];
            }
            if (validation is not null) return Results.ValidationProblem(validation);
            var tender = new Tender { Id = Guid.NewGuid(), Title = request.Title.Trim(), Category = request.Category.Trim(), PropertyType = request.PropertyType.Trim(), Location = request.Location.Trim(), Area = request.Area.Trim(), BudgetFrom = request.BudgetFrom, BudgetTo = request.BudgetTo, Description = request.Description.Trim(), Deadline = request.Deadline.ToUniversalTime() };
            db.Tenders.Add(tender);
            await db.SaveChangesAsync();
            return Results.Created($"/api/tenders/{tender.Id}", new TenderDto(tender.Id, tender.Title, tender.Category, tender.PropertyType, tender.Location, tender.Area, tender.BudgetFrom, tender.BudgetTo, tender.Description, tender.Deadline, tender.Status, tender.CreatedAt, 0));
        });

        api.MapPost("/tenders/{id:guid}/bids", async (AppDbContext db, Guid id, CreateBidRequest request) =>
        {
            var validation = Validate(request);
            var tender = await db.Tenders.FirstOrDefaultAsync(x => x.Id == id);
            if (tender is null) return Results.NotFound();
            if (tender.Status != TenderStatus.Open)
            {
                validation ??= new Dictionary<string, string[]>();
                validation["Tender"] = ["Тендер больше не принимает отклики."];
            }
            if (validation is not null) return Results.ValidationProblem(validation);
            var bid = new TenderBid { Id = Guid.NewGuid(), TenderId = id, CompanyName = request.CompanyName.Trim(), ContactName = request.ContactName.Trim(), Email = request.Email.Trim(), Phone = request.Phone.Trim(), Amount = request.Amount, Message = request.Message.Trim() };
            db.TenderBids.Add(bid);
            await db.SaveChangesAsync();
            return Results.Created($"/api/tenders/{id}/bids/{bid.Id}", new { bid.Id, message = "Отклик отправлен" });
        });
    }

    private static Dictionary<string, string[]>? Validate<T>(T request)
    {
        var context = new System.ComponentModel.DataAnnotations.ValidationContext(request!);
        var results = new List<System.ComponentModel.DataAnnotations.ValidationResult>();
        if (System.ComponentModel.DataAnnotations.Validator.TryValidateObject(request!, context, results, true)) return null;
        return results.GroupBy(x => x.MemberNames.FirstOrDefault() ?? "Request").ToDictionary(x => x.Key, x => x.Select(r => r.ErrorMessage ?? "Некорректное значение.").ToArray());
    }
}
