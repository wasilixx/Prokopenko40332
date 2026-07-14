using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.Blazor.Services
{
    public interface IProductService
    {
        event Action? ProductsChanged;
        List<Boat> Boats { get; }
        List<Category> Categories { get; }
        int CurrentPage { get; set; }
        int TotalPages { get; }
        int ItemsPerPage { get; set; }
        string CurrentCategory { get; set; }
        
        Task GetBoatsAsync();
        Task GetCategoriesAsync();
        Task SetCategoryAsync(string category);
        Task SetPageAsync(int page);
    }
}
