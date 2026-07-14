using Microsoft.AspNetCore.Mvc;
using Prokopenko.UI.Services;

namespace Prokopenko.UI.Controllers
{
    public class ProductController : Controller
    {
        private readonly IProductService _productService;

        public ProductController(IProductService productService)
        {
            _productService = productService;
        }

        public async Task<IActionResult> Index(string? category)
        {
            var categoriesResponse = await _productService.GetCategoryListAsync();
            var productsResponse = await _productService.GetProductListAsync(category);

            if (!categoriesResponse.Success || !productsResponse.Success)
            {
                return View("Error");
            }

            ViewBag.Categories = categoriesResponse.Data;
            ViewBag.CurrentCategory = category ?? "all";

            return View(productsResponse.Data);
        }

        public async Task<IActionResult> Details(int id)
        {
            var response = await _productService.GetProductByIdAsync(id);
            if (!response.Success)
            {
                return NotFound();
            }
            return View(response.Data);
        }
    }
}
