using HostelBooking.Api.Dtos;

namespace HostelBooking.Api.Services;

public interface IHostelService
{
    Task<IEnumerable<HostelListItemDto>> GetAllHostelsAsync();
    Task<HostelDetailsDto?> GetHostelDetailsAsync(Guid id);
}