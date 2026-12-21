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
}