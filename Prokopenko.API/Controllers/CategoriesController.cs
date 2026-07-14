using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Prokopenko.API.Data;
using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CategoriesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Categories
        [HttpGet]
        public async Task<ActionResult<ResponseData<List<Category>>>> GetCategories()
        {
            var categories = await _context.Categories.ToListAsync();
            return Ok(ResponseData<List<Category>>.SuccessResponse(categories));
        }
    }
}
