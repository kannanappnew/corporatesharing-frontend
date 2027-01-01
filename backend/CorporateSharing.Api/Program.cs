using System.Security.Claims;
using System.Text;
using CorporateSharing.Api.Infrastructure;
using CorporateSharing.Api.Tenancy;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("CorporateSharing")
    ?? Environment.GetEnvironmentVariable("CORPORATESHARING_DATABASE_URL");
if (string.IsNullOrWhiteSpace(connectionString))
    throw new InvalidOperationException("Configure ConnectionStrings:CorporateSharing or CORPORATESHARING_DATABASE_URL.");

var issuer = builder.Configuration["Authentication:Issuer"] ?? Environment.GetEnvironmentVariable("AUTH_ISSUER");
var audience = builder.Configuration["Authentication:Audience"] ?? Environment.GetEnvironmentVariable("AUTH_AUDIENCE");
var signingKey = builder.Configuration["Authentication:SigningKey"] ?? Environment.GetEnvironmentVariable("AUTH_SIGNING_KEY");
if (string.IsNullOrWhiteSpace(issuer) || string.IsNullOrWhiteSpace(audience) || string.IsNullOrWhiteSpace(signingKey) || Encoding.UTF8.GetByteCount(signingKey) < 32)
    throw new InvalidOperationException("Configure AUTH_ISSUER, AUTH_AUDIENCE and an AUTH_SIGNING_KEY of at least 32 UTF-8 bytes.");

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ITenantContext, ClaimsTenantContext>();
builder.Services.AddDbContext<CorporateSharingDbContext>(options => options.UseNpgsql(connectionString));
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
{
    options.MapInboundClaims = false;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true, ValidIssuer = issuer,
        ValidateAudience = true, ValidAudience = audience,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(signingKey)),
        ValidateLifetime = true,
        ClockSkew = TimeSpan.FromSeconds(30),
        NameClaimType = "sub",
        RoleClaimType = "role"
    };
});
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("TenantMember", policy => policy.RequireAuthenticatedUser().RequireClaim("tenant_id"));
    options.AddPolicy("PlatformAdmin", policy => policy.RequireAuthenticatedUser().RequireClaim("platform_role", "admin"));
});
builder.Services.AddHealthChecks().AddDbContextCheck<CorporateSharingDbContext>();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapHealthChecks("/health/ready");
app.MapGet("/api/v1/session", (ClaimsPrincipal user, ITenantContext tenant) => Results.Ok(new
{
    subject = user.FindFirstValue("sub"),
    tenantId = tenant.TenantId,
    roles = user.FindAll("role").Select(claim => claim.Value).ToArray()
})).RequireAuthorization("TenantMember");
app.Run();

public partial class Program { }
