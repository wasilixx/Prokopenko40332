using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Prokopenko.API.Data;
using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BoatsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BoatsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Boats
        [HttpGet]
        public async Task<ActionResult<ResponseData<List<Boat>>>> GetBoats(string? category)
        {
            IQueryable<Boat> query = _context.Boats;

            if (!string.IsNullOrEmpty(category) && category != "all")
            {
                query = query.Where(b => b.Category!.NormalizedName == category);
            }

            var boats = await query.Include(b => b.Category).ToListAsync();
            return Ok(ResponseData<List<Boat>>.SuccessResponse(boats));
        }

        // GET: api/Boats/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ResponseData<Boat>>> GetBoat(int id)
        {
            var boat = await _context.Boats.Include(b => b.Category).FirstOrDefaultAsync(b => b.Id == id);

            if (boat == null)
            {
                return NotFound(ResponseData<Boat>.ErrorResponse("Лодка не найдена"));
            }

            return Ok(ResponseData<Boat>.SuccessResponse(boat));
        }

        // POST: api/Boats
        [HttpPost]
        public async Task<ActionResult<ResponseData<Boat>>> PostBoat(Boat boat)
        {
            _context.Boats.Add(boat);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetBoat", new { id = boat.Id }, ResponseData<Boat>.SuccessResponse(boat));
        }

        // PUT: api/Boats/5
        [HttpPut("{id}")]
        public async Task<ActionResult<ResponseData<Boat>>> PutBoat(int id, Boat boat)
        {
            if (id != boat.Id)
            {
                return BadRequest(ResponseData<Boat>.ErrorResponse("ID лодки не совпадает"));
            }

            _context.Entry(boat).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Boats.AnyAsync(e => e.Id == id))
                {
                    return NotFound(ResponseData<Boat>.ErrorResponse("Лодка не найдена"));
                }
                throw;
            }

            return Ok(ResponseData<Boat>.SuccessResponse(boat));
        }

        // DELETE: api/Boats/5
        [HttpDelete("{id}")]
        public async Task<ActionResult<ResponseData<bool>>> DeleteBoat(int id)
        {
            var boat = await _context.Boats.FindAsync(id);
            if (boat == null)
            {
                return NotFound(ResponseData<bool>.ErrorResponse("Лодка не найдена", false));
            }

            _context.Boats.Remove(boat);
            await _context.SaveChangesAsync();

            return Ok(ResponseData<bool>.SuccessResponse(true));
        }
    }
}
