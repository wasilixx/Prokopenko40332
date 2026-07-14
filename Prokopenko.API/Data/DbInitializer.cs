using Microsoft.EntityFrameworkCore;
using Prokopenko.Domain.Entities;

namespace Prokopenko.API.Data
{
    public static class DbInitializer
    {
        public static async Task SeedAsync(AppDbContext context)
        {
            await context.Database.EnsureCreatedAsync();

            if (!await context.Categories.AnyAsync())
            {
                var categories = new List<Category>
                {
                    new() { Id = 1, Name = "Гребные лодки ПВХ", NormalizedName = "rowing-boats" },
                    new() { Id = 2, Name = "Моторно-гребные лодки", NormalizedName = "motor-rowing" },
                    new() { Id = 3, Name = "Лодки НДНД (надувное дно)", NormalizedName = "ndnd-boats" },
                    new() { Id = 4, Name = "Килевые лодки под мотор", NormalizedName = "keel-boats" },
                    new() { Id = 5, Name = "РИБ-лодки (жесткое дно)", NormalizedName = "rib-boats" }
                };

                await context.Categories.AddRangeAsync(categories);
                await context.SaveChangesAsync();
            }

            if (!await context.Boats.AnyAsync())
            {
                var boats = new List<Boat>
                {
                    new()
                    {
                        Id = 1,
                        Name = "Колибри К-240Т",
                        Description = "Легкая двухместная гребная надувная лодка из износостойкого пятислойного ПВХ. Идеально подходит для рыбалки в тихих заводях, охоты на озерах и уединенного отдыха на воде.",
                        Price = 395,
                        Image = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80",
                        CategoryId = 1,
                        Power = 0,
                        Length = 2.4
                    },
                    new()
                    {
                        Id = 2,
                        Name = "Барк B-280NP",
                        Description = "Просторная двухместная гребная лодка, оснащенная навесным транцем под подвесной мотор мощностью до 3 л.с.",
                        Price = 520,
                        Image = "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=600&auto=format&fit=crop&q=80",
                        CategoryId = 2,
                        Power = 3,
                        Length = 2.8
                    },
                    new()
                    {
                        Id = 3,
                        Name = "Аква 3200 НДНД",
                        Description = "Высококлассная моторная лодка с надувным дном низкого давления (НДНД). V-образный киль позволяет быстро выходить на уверенное глиссирование.",
                        Price = 1180,
                        Image = "https://images.unsplash.com/photo-1473842191133-3a568c8f0010?w=600&auto=format&fit=crop&q=80",
                        CategoryId = 3,
                        Power = 10,
                        Length = 3.2
                    }
                };

                await context.Boats.AddRangeAsync(boats);
                await context.SaveChangesAsync();
            }
        }
    }
}
