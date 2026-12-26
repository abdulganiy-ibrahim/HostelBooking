using HostelBooking.Api.Models;
using Microsoft.AspNetCore.Identity;

namespace HostelBooking.Api.Data;

public static class IdentitySeeder
{
    private static readonly string[] Roles = ["Student", "Admin"];

    public static async Task SeedAsync(IServiceProvider services, IConfiguration config, ILogger logger)
    {
        await EnsureRolesAsync(services.GetRequiredService<RoleManager<IdentityRole<Guid>>>());

        var email = config["Admin:Email"];
        var password = config["Admin:Password"];

        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
        {
            logger.LogInformation("Admin seeding skipped: Admin:Email or Admin:Password is not set");
            return;
        }

        var userManager = services.GetRequiredService<UserManager<UserModel>>();
        var admin = await userManager.FindByEmailAsync(email) ?? await CreateAdminAsync(userManager, config, email, password, logger);
        if (admin is null) return;

        // Admins are only admins: with two roles, "which one is the role?" would be ambiguous
        if (await userManager.IsInRoleAsync(admin, "Student"))
            await userManager.RemoveFromRoleAsync(admin, "Student");

        if (!await userManager.IsInRoleAsync(admin, "Admin"))
            await userManager.AddToRoleAsync(admin, "Admin");
    }

    private static async Task EnsureRolesAsync(RoleManager<IdentityRole<Guid>> roleManager)
    {
        foreach (var role in Roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
                await roleManager.CreateAsync(new IdentityRole<Guid>(role));
        }
    }

    private static async Task<UserModel?> CreateAdminAsync(
        UserManager<UserModel> userManager, IConfiguration config, string email, string password, ILogger logger)
    {
        var admin = new UserModel
        {
            UserName = config["Admin:UserName"] ?? "admin",
            Email = email,
            EmailConfirmed = true,
        };

        var result = await userManager.CreateAsync(admin, password);
        if (result.Succeeded) return admin;

        logger.LogError("Could not create the admin account: {Errors}",
            string.Join(", ", result.Errors.Select(e => e.Description)));
        return null;
    }
}