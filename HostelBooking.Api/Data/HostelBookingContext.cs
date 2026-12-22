using HostelBooking.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Data;

public class HostelBookingContext
    : IdentityDbContext<UserModel, IdentityRole<Guid>, Guid>
{
    public HostelBookingContext(
        DbContextOptions<HostelBookingContext> options)
        : base(options)
    {
    }

    public DbSet<HostelModel> Hostels => Set<HostelModel>();
    public DbSet<BlockModel> Blocks => Set<BlockModel>();
    public DbSet<RoomTypeModel> RoomTypes => Set<RoomTypeModel>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder); // keep this, Identity needs it

        builder.Entity<HostelModel>()
            .HasMany(h => h.Blocks).WithOne(b => b.Hostel)
            .HasForeignKey(b => b.HostelId).OnDelete(DeleteBehavior.Cascade);

        builder.Entity<BlockModel>()
            .HasMany(b => b.RoomTypes).WithOne(r => r.Block)
            .HasForeignKey(r => r.BlockId).OnDelete(DeleteBehavior.Cascade);

        builder.Entity<BlockModel>().HasIndex(b => new { b.HostelId, b.Name }).IsUnique();
        builder.Entity<RoomTypeModel>().HasIndex(r => new { r.BlockId, r.Name }).IsUnique();
    }
}