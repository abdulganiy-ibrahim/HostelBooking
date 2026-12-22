using HostelBooking.Api.Models;
using Microsoft.AspNetCore.Identity;
using HostelBooking.Api.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

[ApiController]
[Route("api/auth/")]
public class AuthenticationController : ControllerBase
{
    private readonly UserManager<UserModel> _userManager;
    private readonly SignInManager<UserModel> _signInManager;

    public AuthenticationController(UserManager<UserModel> userManager, SignInManager<UserModel> signInManager)
    {
        _userManager = userManager;
        _signInManager = signInManager;
    }

    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterUserDto registerUserDto)
    {
        var user = new UserModel
        {
            UserName = registerUserDto.UserName,
            Email = registerUserDto.Email
        };
        var result = await _userManager.CreateAsync(user, registerUserDto.Password);
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        var resultRole = await _userManager.AddToRoleAsync(user, "Student");
        if (!resultRole.Succeeded)
        {
            return BadRequest(resultRole.Errors);
        }

        return Ok();
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginUserDto request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null) return Unauthorized();

        var result = await _signInManager.PasswordSignInAsync(
        user, request.Password, isPersistent: true, lockoutOnFailure: true);

        if (result.IsLockedOut)
            return StatusCode(StatusCodes.Status429TooManyRequests,
                new { message = "Too many failed attempts. Please try again in a few minutes." });

        if (!result.Succeeded)
            return Unauthorized(new { message = "Invalid email or password." });

        return Ok();
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> GetCurrentUser()
    {
        var user = await _userManager.GetUserAsync(User);
        if (user == null) return Unauthorized(); // session exists but the user doesn't: treat as signed out

        var roles = await _userManager.GetRolesAsync(user);
        var role = roles.FirstOrDefault() ?? "Student";

        return Ok(new UserDto(user.Id, user.UserName!, user.Email!, role, user.CreatedAt));
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await _signInManager.SignOutAsync();
        return Ok();
    }
}