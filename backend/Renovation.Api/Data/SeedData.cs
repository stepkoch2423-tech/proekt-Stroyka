using Microsoft.EntityFrameworkCore;
using Renovation.Api.Models;

namespace Renovation.Api.Data;

public static class SeedData
{
    public static async Task EnsureSeededAsync(AppDbContext db)
    {
        await db.Database.EnsureCreatedAsync();
        if (await db.Services.AnyAsync()) return;

        db.Services.AddRange(
            new Service { Id = Guid.Parse("11111111-1111-1111-1111-111111111111"), Slug = "full-renovation", Title = "Ремонт под ключ", Category = "Комплексный ремонт", Description = "Берём на себя всё: от черновых работ и инженерии до света, мебели и финальной уборки.", PriceFrom = 24500, Duration = "от 8 недель", Icon = "↗", Featured = true },
            new Service { Id = Guid.Parse("22222222-2222-2222-2222-222222222222"), Slug = "design-project", Title = "Дизайн-проект", Category = "Дизайн", Description = "Планировки, 3D-визуализации, подбор материалов и понятная смета без сюрпризов.", PriceFrom = 1800, Duration = "от 3 недель", Icon = "✳", Featured = true },
            new Service { Id = Guid.Parse("33333333-3333-3333-3333-333333333333"), Slug = "bathroom", Title = "Ванная комната", Category = "Отделка", Description = "Гидроизоляция, плитка, сантехника и тёплый пол — соберём всё в один аккуратный проект.", PriceFrom = 78000, Duration = "от 3 недель", Icon = "⌁", Featured = true },
            new Service { Id = Guid.Parse("44444444-4444-4444-4444-444444444444"), Slug = "kitchen", Title = "Кухня и гостиная", Category = "Отделка", Description = "Сделаем пространство удобным для жизни, встреч и ежедневных маленьких ритуалов.", PriceFrom = 115000, Duration = "от 4 недель", Icon = "□", Featured = false },
            new Service { Id = Guid.Parse("55555555-5555-5555-5555-555555555555"), Slug = "house-renovation", Title = "Ремонт дома", Category = "Загородные дома", Description = "Тепло, инженерные системы, фасад и интерьер — координируем работы на объекте целиком.", PriceFrom = 640000, Duration = "от 12 недель", Icon = "⌂", Featured = true },
            new Service { Id = Guid.Parse("66666666-6666-6666-6666-666666666666"), Slug = "finishing", Title = "Чистовая отделка", Category = "Отделка", Description = "Стены, пол, двери и свет в единой концепции — можно заезжать сразу после сдачи.", PriceFrom = 9200, Duration = "от 4 недель", Icon = "✦", Featured = false });

        db.Projects.AddRange(
            new Project { Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"), Title = "Тихая квартира на Патриарших", Category = "Квартира", Location = "Москва, 2024", Area = "86 м²", Duration = "11 недель", ImageUrl = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", Description = "Светлый интерьер с натуральным дубом и мягкими графичными акцентами.", Featured = true },
            new Project { Id = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"), Title = "Дом в сосновом лесу", Category = "Дом", Location = "Истринский район, 2023", Area = "178 м²", Duration = "18 недель", ImageUrl = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", Description = "Тёплый семейный дом, где архитектура работает вместе с ландшафтом.", Featured = true },
            new Project { Id = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc"), Title = "Квартира для большой семьи", Category = "Квартира", Location = "Химки, 2024", Area = "124 м²", Duration = "14 недель", ImageUrl = "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85", Description = "Функциональные зоны, много хранения и спокойная цветовая гамма.", Featured = false });

        db.Tenders.AddRange(
            new Tender { Id = Guid.Parse("dddddddd-dddd-dddd-dddd-dddddddddddd"), Title = "Ремонт двушки с объединением кухни и гостиной", Category = "Комплексный ремонт", PropertyType = "Квартира", Location = "Москва, Сокол", Area = "72 м²", BudgetFrom = 950000, BudgetTo = 1350000, Description = "Нужен полный ремонт с дизайн-проектом, переносом электрики и тёплым полом в санузле.", Deadline = DateTime.UtcNow.AddDays(18), Status = TenderStatus.Open, CreatedAt = DateTime.UtcNow.AddDays(-2) },
            new Tender { Id = Guid.Parse("eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee"), Title = "Отделка загородного дома под ключ", Category = "Загородные дома", PropertyType = "Дом", Location = "Московская область, Истра", Area = "146 м²", BudgetFrom = 2800000, BudgetTo = 3600000, Description = "Чистовая отделка, инженерия и благоустройство террасы. Материалы уже выбраны.", Deadline = DateTime.UtcNow.AddDays(24), Status = TenderStatus.Open, CreatedAt = DateTime.UtcNow.AddDays(-5) });

        await db.SaveChangesAsync();
    }
}
