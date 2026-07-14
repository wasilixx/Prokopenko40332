using Microsoft.EntityFrameworkCore;
using Prokopenko.Domain.Entities;

namespace Prokopenko.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Boat> Boats => Set<Boat>();
        public DbSet<Category> Categories => Set<Category>();
    }
}
