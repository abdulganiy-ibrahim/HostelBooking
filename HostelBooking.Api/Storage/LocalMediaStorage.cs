namespace HostelBooking.Api.Storage;

public class LocalMediaStorage : IMediaStorage
{
    private readonly string _webRoot;

    public LocalMediaStorage(IWebHostEnvironment env)
    {
        _webRoot = env.WebRootPath ?? Path.Combine(env.ContentRootPath, "wwwroot");
    }

    public async Task<StoredMedia> SaveAsync(IFormFile file, string folder, CancellationToken ct)
    {
        if (!MediaRules.TryGet(file.ContentType, out var info))
            throw new InvalidOperationException("Unsupported media type.");

        var directory = Path.Combine(_webRoot, "uploads", folder);
        Directory.CreateDirectory(directory);

        // Never use the client's file name: generate our own and take the extension from the verified type
        var fileName = $"{Guid.NewGuid():N}{info.Extension}";
        await using (var target = File.Create(Path.Combine(directory, fileName)))
        {
            await file.CopyToAsync(target, ct);
        }

        return new StoredMedia($"/uploads/{folder}/{fileName}", info.Type);
    }

    public void Delete(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return;

        var relative = url.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
        var fullPath = Path.GetFullPath(Path.Combine(_webRoot, relative));

        // Safety: only ever delete inside wwwroot/uploads
        var uploadsRoot = Path.GetFullPath(Path.Combine(_webRoot, "uploads")) + Path.DirectorySeparatorChar;
        if (fullPath.StartsWith(uploadsRoot, StringComparison.Ordinal) && File.Exists(fullPath))
            File.Delete(fullPath);
    }
}