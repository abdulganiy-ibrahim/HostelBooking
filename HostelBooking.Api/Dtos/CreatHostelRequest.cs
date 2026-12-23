using Microsoft.AspNetCore.Mvc;

namespace HostelBooking.Api.Dtos;

public class CreateHostelRequest
{
    // The hostel details, sent as a JSON string
    [FromForm(Name = "data")]
    public string Data { get; set; } = string.Empty;

    // Optional image or video
    [FromForm(Name = "media")]
    public IFormFile? Media { get; set; }
}