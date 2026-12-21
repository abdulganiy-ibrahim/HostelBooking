using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace HostelBooking.Api.Models;

public class UserModel : IdentityUser<Guid>
{
    [Required]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}