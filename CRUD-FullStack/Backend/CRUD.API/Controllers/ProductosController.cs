using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CRUD.API.Data;
using CRUD.API.Models;
using CRUD.API.Models.DTOs;

namespace CRUD.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductoDTO>>> GetProductos()
        {
            return await _context.Productos
                .Where(p => p.Activo)
                .Select(p => new ProductoDTO
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Descripcion = p.Descripcion,
                    Precio = p.Precio,
                    Stock = p.Stock,
                    FechaCreacion = p.FechaCreacion
                })
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProductoDTO>> GetProducto(int id)
        {
            var producto = await _context.Productos
                .Where(p => p.Id == id && p.Activo)
                .Select(p => new ProductoDTO
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Descripcion = p.Descripcion,
                    Precio = p.Precio,
                    Stock = p.Stock,
                    FechaCreacion = p.FechaCreacion
                })
                .FirstOrDefaultAsync();

            if (producto == null)
                return NotFound();

            return producto;
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutProducto(int id, UpdateProductoDTO productoDTO)
        {
            if (id != productoDTO.Id)
                return BadRequest();

            var producto = await _context.Productos.FindAsync(id);
            if (producto == null || !producto.Activo)
                return NotFound();

            producto.Nombre = productoDTO.Nombre;
            producto.Descripcion = productoDTO.Descripcion;
            producto.Precio = productoDTO.Precio;
            producto.Stock = productoDTO.Stock;
            producto.FechaActualizacion = DateTime.UtcNow;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductoExists(id))
                    return NotFound();
                throw;
            }

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult<ProductoDTO>> PostProducto(CreateProductoDTO productoDTO) 
        {
            // Check if a product with the same name already exists
            bool productExists = await _context.Productos
                .AnyAsync(p => p.Nombre.ToLower() == productoDTO.Nombre.ToLower() && p.Activo);

            if (productExists)
            {
                return Conflict(new { message = $"Ya existe un producto con el nombre '{productoDTO.Nombre}'" });
            }

            var producto = new Producto
            {
                Nombre = productoDTO.Nombre,
                Descripcion = productoDTO.Descripcion,
                Precio = productoDTO.Precio,
                Stock = productoDTO.Stock,
                Activo = true,
                FechaCreacion = DateTime.UtcNow
            };

            _context.Productos.Add(producto);
            await _context.SaveChangesAsync();

            var result = new ProductoDTO
            {
                Id = producto.Id,
                Nombre = producto.Nombre,
                Descripcion = producto.Descripcion,
                Precio = producto.Precio,
                Stock = producto.Stock,
                FechaCreacion = producto.FechaCreacion
            };

            return CreatedAtAction(nameof(GetProducto), new { id = producto.Id }, result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProducto(int id)
        {
            var producto = await _context.Productos.FindAsync(id);
            if (producto == null || !producto.Activo)
                return NotFound();

            producto.Activo = false;
            producto.FechaActualizacion = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProductoExists(int id)
        {
            return _context.Productos.Any(e => e.Id == id && e.Activo);
        }
    }
}
