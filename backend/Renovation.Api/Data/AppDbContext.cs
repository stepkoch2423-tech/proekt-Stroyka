using Microsoft.EntityFrameworkCore;
using Renovation.Api.Models;

namespace Renovation.Api.Data;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Service> Services => Set<Service>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<Tender> Tenders => Set<Tender>();
    public DbSet<TenderBid> TenderBids => Set<TenderBid>();
    public DbSet<Lead> Leads => Set<Lead>();
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Service>().HasIndex(x => x.Slug).IsUnique();
        modelBuilder.Entity<Tender>().HasIndex(x => new { x.Status, x.CreatedAt });
        modelBuilder.Entity<TenderBid>().HasOne(x => x.Tender).WithMany(x => x.Bids).HasForeignKey(x => x.TenderId).OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<User>().HasIndex(x => x.Email).IsUnique();
    }
}
