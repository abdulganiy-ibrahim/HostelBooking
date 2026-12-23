using System.Text;
using HostelBooking.Api.Models;

namespace HostelBooking.Api.Storage;

public static class MediaRules
{
    public const long MaxImageBytes = 5 * 1024 * 1024;   // 5 MB
    public const long MaxVideoBytes = 50 * 1024 * 1024;  // 50 MB
    public const long MaxRequestBytes = MaxVideoBytes + 1024 * 1024; // room for the JSON part

    private static readonly Dictionary<string, (string Extension, HostelMediaType Type)> Allowed = new()
    {
        ["image/jpeg"] = (".jpg", HostelMediaType.Image),
        ["image/png"] = (".png", HostelMediaType.Image),
        ["image/webp"] = (".webp", HostelMediaType.Image),
        ["video/mp4"] = (".mp4", HostelMediaType.Video),
        ["video/webm"] = (".webm", HostelMediaType.Video),
    };

    public static bool TryGet(string contentType, out (string Extension, HostelMediaType Type) info) =>
        Allowed.TryGetValue(contentType.ToLowerInvariant(), out info);

    /// <summary>Returns an error message, or null if the file is acceptable.</summary>
    public static async Task<string?> ValidateAsync(IFormFile file, CancellationToken ct)
    {
        if (file.Length == 0) return "The uploaded file is empty.";

        if (!TryGet(file.ContentType, out var info))
            return "Upload a JPG, PNG or WebP image, or an MP4 or WebM video.";

        var max = info.Type == HostelMediaType.Video ? MaxVideoBytes : MaxImageBytes;
        if (file.Length > max) return "Images must be under 5 MB and videos under 50 MB.";

        // The Content-Type header is set by the client, so also check the file's real signature
        if (!await HasValidSignatureAsync(file, file.ContentType.ToLowerInvariant(), ct))
            return "The file's content doesn't match its type.";

        return null;
    }

    private static async Task<bool> HasValidSignatureAsync(IFormFile file, string contentType, CancellationToken ct)
    {
        var header = new byte[12];
        await using var stream = file.OpenReadStream();
        var read = await stream.ReadAtLeastAsync(header, header.Length, throwOnEndOfStream: false, ct);
        if (read < header.Length) return false;

        return contentType switch
        {
            "image/jpeg" => header[0] == 0xFF && header[1] == 0xD8 && header[2] == 0xFF,
            "image/png" => header.AsSpan(0, 8).SequenceEqual(new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A }),
            "image/webp" => Encoding.ASCII.GetString(header, 0, 4) == "RIFF" && Encoding.ASCII.GetString(header, 8, 4) == "WEBP",
            "video/mp4" => Encoding.ASCII.GetString(header, 4, 4) == "ftyp",
            "video/webm" => header[0] == 0x1A && header[1] == 0x45 && header[2] == 0xDF && header[3] == 0xA3,
            _ => false,
        };
    }
}