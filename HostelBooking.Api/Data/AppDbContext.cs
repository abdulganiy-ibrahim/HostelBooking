using HostelBooking.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Data;

public class AppDbContext
    : IdentityDbContext<UserModel, IdentityRole<Guid>, Guid>
{
    public AppDbContext(
        DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<HostelModel> Hostels => Set<HostelModel>();
    public DbSet<BlockModel> Blocks => Set<BlockModel>();
    public DbSet<RoomTypeModel> RoomTypes => Set<RoomTypeModel>();
    public DbSet<BookingModel> Bookings => Set<BookingModel>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder); // keep this, Identity needs it

        builder.Entity<BookingModel>(entity =>
        {
            entity.Property(b => b.Status).HasConversion<string>().HasMaxLength(20);

            // Restrict: a hostel with bookings can't be deleted by accident
            entity.HasOne(b => b.User).WithMany().HasForeignKey(b => b.UserId).OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(b => b.RoomType).WithMany().HasForeignKey(b => b.RoomTypeId).OnDelete(DeleteBehavior.Restrict);

            // One active booking per student: a partial unique index that ignores cancelled bookings
            entity.HasIndex(b => b.UserId).IsUnique().HasFilter("\"Status\" <> 'Cancelled'");
        });

        // Safety net: the counter can never go negative or above capacity.
        // PostgreSQL: "BookedRooms" >= 0 AND "BookedRooms" <= "TotalRooms"
        builder.Entity<RoomTypeModel>().ToTable(t =>
            t.HasCheckConstraint(
                "CK_RoomTypes_BookedRooms",
                "\"BookedRooms\" >= 0 AND \"BookedRooms\" <= \"TotalRooms\""));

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