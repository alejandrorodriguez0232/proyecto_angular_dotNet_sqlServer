using Microsoft.EntityFrameworkCore;
using CRUD.API.Models;

namespace CRUD.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Producto> Productos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Producto>(entity =>
            {
                entity.HasIndex(p => p.Nombre).IsUnique();
                entity.Property(p => p.Precio).HasColumnType("decimal(18,2)");
                entity.Property(p => p.FechaCreacion).HasDefaultValueSql("GETUTCDATE()");
            });
        }
    }
}
