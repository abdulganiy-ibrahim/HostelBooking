using HostelBooking.Api.Models;

namespace HostelBooking.Api.Storage;

/// <param name="Url">Relative path, e.g. /uploads/hostels/abc.jpg</param>
public record StoredMedia(string Url, HostelMediaType Type);

public interface IMediaStorage
{
    Task<StoredMedia> SaveAsync(IFormFile file, string folder, CancellationToken ct);
    void Delete(string? url);
}