using CorporateSharing.Api.Tenancy;
using Microsoft.EntityFrameworkCore;

namespace CorporateSharing.Api.Infrastructure;

public sealed class CorporateSharingDbContext(DbContextOptions<CorporateSharingDbContext> options, ITenantContext tenant)
    : DbContext(options)
{
    public DbSet<TenantRecord> Tenants => Set<TenantRecord>();
    public DbSet<LegalEntityRecord> LegalEntities => Set<LegalEntityRecord>();
    public DbSet<PropertyRecord> Properties => Set<PropertyRecord>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<TenantRecord>(entity =>
        {
            entity.ToTable("tenants");
            entity.HasKey(x => x.Id);
            entity.Property(x => x.Name).HasMaxLength(160).IsRequired();
            entity.HasQueryFilter(x => x.TenantId == tenant.TenantId);
        });
        modelBuilder.Entity<LegalEntityRecord>(entity =>
        {
            entity.ToTable("legal_entities");
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.TenantId, x.Code }).IsUnique();
            entity.HasAlternateKey(x => new { x.TenantId, x.Id });
            entity.Property(x => x.Code).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Name).HasMaxLength(200).IsRequired();
            entity.HasQueryFilter(x => x.TenantId == tenant.TenantId);
        });
        modelBuilder.Entity<PropertyRecord>(entity =>
        {
            entity.ToTable("properties");
            entity.HasKey(x => x.Id);
            entity.HasIndex(x => new { x.TenantId, x.Code }).IsUnique();
            entity.Property(x => x.Code).HasMaxLength(40).IsRequired();
            entity.Property(x => x.Name).HasMaxLength(200).IsRequired();
            entity.HasOne<LegalEntityRecord>().WithMany().HasForeignKey(x => new { x.TenantId, x.LegalEntityId }).HasPrincipalKey(x => new { x.TenantId, x.Id }).OnDelete(DeleteBehavior.Restrict);
            entity.HasQueryFilter(x => x.TenantId == tenant.TenantId);
        });
    }

    public override int SaveChanges()
    {
        StampTenantAndTimestamps();
        return base.SaveChanges();
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        StampTenantAndTimestamps();
        return base.SaveChangesAsync(cancellationToken);
    }

    private void StampTenantAndTimestamps()
    {
        var tenantId = tenant.TenantId;
        var now = DateTimeOffset.UtcNow;
        foreach (var entry in ChangeTracker.Entries<TenantOwnedEntity>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.Id = entry.Entity.Id == Guid.Empty ? Guid.NewGuid() : entry.Entity.Id;
                entry.Entity.TenantId = tenantId;
                entry.Entity.CreatedAt = now;
            }
            else if (entry.State == EntityState.Modified)
            {
                if (entry.Entity.TenantId != tenantId)
                    throw new UnauthorizedAccessException("Cross-tenant entity mutation rejected.");
                entry.Property(x => x.TenantId).IsModified = false;
            }
            if (entry.State is EntityState.Added or EntityState.Modified)
                entry.Entity.UpdatedAt = now;
        }
    }
}

public sealed class TenantRecord : TenantOwnedEntity
{
    public string Name { get; set; } = string.Empty;
}

public sealed class LegalEntityRecord : TenantOwnedEntity
{
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
}

public sealed class PropertyRecord : TenantOwnedEntity
{
    public Guid LegalEntityId { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
}
