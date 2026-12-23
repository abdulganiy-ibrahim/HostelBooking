using HostelBooking.Api.Data; // your DbContext namespace
using HostelBooking.Api.Models;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace HostelBooking.Api.Services;

public class BookingService(AppDbContext db, ILogger<BookingService> logger) : IBookingService
{
    private const int UniqueIndexViolation = 2601;
    private const int UniqueConstraintViolation = 2627;

    public async Task<BookingResult> CreateAsync(Guid userId, Guid roomTypeId, CancellationToken ct)
    {
        var roomType = await db.RoomTypes
            .AsNoTracking()
            .SingleOrDefaultAsync(r => r.Id == roomTypeId, ct);

        if (roomType is null)
            return BookingResult.Fail(BookingError.RoomTypeNotFound);

        // A shortcut for the common case. The unique index is what really enforces the rule.
        if (await HasActiveBookingAsync(userId, ct))
            return BookingResult.Fail(BookingError.AlreadyBooked);

        await using var transaction = await db.Database.BeginTransactionAsync(ct);

        var booking = new BookingModel
        {
            UserId = userId,
            RoomTypeId = roomTypeId,
            Price = roomType.Price,
        };

        if (!await TryInsertAsync(booking, ct))
            return BookingResult.Fail(BookingError.AlreadyBooked);

        // Claimed last, so the lock on the room type row is held only until the commit below.
        if (!await TryClaimRoomAsync(roomTypeId, ct))
        {
            logger.LogInformation("Student {UserId} lost: room type {RoomTypeId} is full", userId, roomTypeId);
            return BookingResult.Fail(BookingError.SoldOut); // no commit, so the insert is rolled back
        }

        await transaction.CommitAsync(ct);
        logger.LogInformation("Student {UserId} got a room in {RoomTypeId}", userId, roomTypeId);

        return BookingResult.Success((await LoadAsync(booking.Id, ct))!);
    }

    public Task<List<BookingModel>> GetForUserAsync(Guid userId, CancellationToken ct) =>
        Query().Where(b => b.UserId == userId).OrderByDescending(b => b.BookedAt).ToListAsync(ct);

    public Task<List<BookingModel>> GetAllAsync(CancellationToken ct) =>
        Query().OrderByDescending(b => b.BookedAt).ToListAsync(ct);

    private async Task<bool> TryInsertAsync(BookingModel booking, CancellationToken ct)
    {
        db.Bookings.Add(booking);

        try
        {
            await db.SaveChangesAsync(ct);
            return true;
        }
        catch (DbUpdateException ex) when (IsDuplicateKey(ex))
        {
            return false;
        }
    }

    private async Task<bool> TryClaimRoomAsync(Guid roomTypeId, CancellationToken ct)
    {
        var rowsChanged = await db.RoomTypes
            .Where(r => r.Id == roomTypeId && r.BookedRooms < r.TotalRooms)
            .ExecuteUpdateAsync(s => s.SetProperty(r => r.BookedRooms, r => r.BookedRooms + 1), ct);

        return rowsChanged == 1;
    }

    private static bool IsDuplicateKey(DbUpdateException ex) =>
        ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation };

    private Task<bool> HasActiveBookingAsync(Guid userId, CancellationToken ct) =>
        db.Bookings.AnyAsync(b => b.UserId == userId && b.Status != BookingStatus.Cancelled, ct);

    private Task<BookingModel?> LoadAsync(Guid id, CancellationToken ct) =>
        Query().FirstOrDefaultAsync(b => b.Id == id, ct);

    private IQueryable<BookingModel> Query() =>
        db.Bookings
            .AsNoTracking()
            .Include(b => b.User)
            .Include(b => b.RoomType)
            .ThenInclude(r => r.Block)
            .ThenInclude(b => b.Hostel);
}