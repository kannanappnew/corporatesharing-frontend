namespace CorporateSharing.Api.Tenancy;

public interface ITenantContext
{
    Guid TenantId { get; }
}

public sealed class ClaimsTenantContext(IHttpContextAccessor accessor) : ITenantContext
{
    public Guid TenantId
    {
        get
        {
            var raw = accessor.HttpContext?.User.FindFirst("tenant_id")?.Value;
            if (!Guid.TryParse(raw, out var tenantId))
                throw new UnauthorizedAccessException("A valid tenant_id claim is required.");
            return tenantId;
        }
    }
}
