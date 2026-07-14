using System.Net.Http.Json;
using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.Blazor.Services
{
    public class ApiProductService : IProductService
    {
        private readonly HttpClient _httpClient;
        
        public event Action? ProductsChanged;
        public List<Boat> Boats { get; private set; } = new();
        public List<Category> Categories { get; private set; } = new();
        public int CurrentPage { get; set; } = 1;
        public int TotalPages { get; private set; } = 1;
        public int ItemsPerPage { get; set; } = 3;
        public string CurrentCategory { get; set; } = "all";

        public ApiProductService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task GetCategoriesAsync()
        {
            var response = await _httpClient.GetFromJsonAsync<ResponseData<List<Category>>>("api/Categories");
            if (response?.Success == true && response.Data != null)
            {
                Categories = response.Data;
                ProductsChanged?.Invoke();
            }
        }

        public async Task GetBoatsAsync()
        {
            var url = $"api/Boats?category={CurrentCategory}";
            var response = await _httpClient.GetFromJsonAsync<ResponseData<List<Boat>>>(url);
            
            if (response?.Success == true && response.Data != null)
            {
                var filtered = response.Data;
                TotalPages = (int)Math.Ceiling((double)filtered.Count / ItemsPerPage);
                Boats = filtered.Skip((CurrentPage - 1) * ItemsPerPage).Take(ItemsPerPage).ToList();
                ProductsChanged?.Invoke();
            }
        }

        public async Task SetCategoryAsync(string category)
        {
            CurrentCategory = category;
            CurrentPage = 1;
            await GetBoatsAsync();
        }

        public async Task SetPageAsync(int page)
        {
            CurrentPage = page;
            await GetBoatsAsync();
        }
    }
}
