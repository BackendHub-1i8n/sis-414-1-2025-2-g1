namespace Backend.WebApi.Controllers;

using System.Threading;
using System.Threading.Tasks;
using Backend.Domain.Services.Interfaces;
using Backend.WebApi.Interfaces.Rest.Dto;
using Backend.WebApi.Interfaces.Rest.Mapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/roles-permisos")]
// [Authorize(Roles = "ADMIN")]
public sealed class RolesController : ControllerBase
{
    private readonly IRolePermissionService _rolePermissionService;

    public RolesController(IRolePermissionService rolePermissionService)
    {
        _rolePermissionService = rolePermissionService;
    }

    /// <summary>
    /// Create a new role.
    /// </summary>
    [HttpPost("crear-rol")]
    public async Task<IActionResult> CreateRole(
        [FromBody] RoleCreateRequest request,
        CancellationToken ct)
    {
        var role = await _rolePermissionService.CreateRoleAsync(
            request.Name,
            request.Description,
            ct);

        var dto = role.ToRoleResponse();
        return Ok(dto);
    }

    /// <summary>
    /// Create a new permission.
    /// </summary>
    [HttpPost("crear-permiso")]
    public async Task<IActionResult> CreatePermission(
        [FromBody] PermissionCreateRequest request,
        CancellationToken ct)
    {
        var permission = await _rolePermissionService.CreatePermissionAsync(
            request.Code,
            request.Name,
            request.Description,
            ct);

        var dto = permission.ToPermissionResponse();
        return Ok(dto);
    }

    /// <summary>
    /// Assign an existing permission to an existing role.
    /// </summary>
    [HttpPost("asignar-permiso-rol")]
    public async Task<IActionResult> AssignPermissionToRole(
        [FromBody] AssignPermissionToRoleRequest request,
        CancellationToken ct)
    {
        await _rolePermissionService.AssignPermissionToRoleAsync(
            request.RoleName,
            request.PermissionCode,
            ct);

        return Ok(new { message = "permission assigned to role" });
    }
}
