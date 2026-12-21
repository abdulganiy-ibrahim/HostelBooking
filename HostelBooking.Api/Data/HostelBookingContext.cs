using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Data;

public class HostelBookingContext : DbContext
{
    public HostelBookingContext(DbContextOptions<HostelBookingContext> options) : base(options)
    {
    }
    
}