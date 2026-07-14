using System.Net.Http.Json;
using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.UI.Services
{
    public class ApiProductService : IProductService
    {
        private readonly HttpClient _httpClient;

        public ApiProductService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<ResponseData<List<Category>>> GetCategoryListAsync()
        {
            var response = await _httpClient.GetFromJsonAsync<ResponseData<List<Category>>>("api/Categories");
            return response ?? ResponseData<List<Category>>.ErrorResponse("Ошибка получения категорий");
        }

        public async Task<ResponseData<List<Boat>>> GetProductListAsync(string? categoryNormalizedName = null)
        {
            var url = $"api/Boats?category={categoryNormalizedName ?? "all"}";
            var response = await _httpClient.GetFromJsonAsync<ResponseData<List<Boat>>>(url);
            return response ?? ResponseData<List<Boat>>.ErrorResponse("Ошибка получения лодок");
        }

        public async Task<ResponseData<Boat>> GetProductByIdAsync(int id)
        {
            var response = await _httpClient.GetFromJsonAsync<ResponseData<Boat>>($"api/Boats/{id}");
            return response ?? ResponseData<Boat>.ErrorResponse("Ошибка получения лодки");
        }

        public async Task<ResponseData<Boat>> CreateProductAsync(Boat boat)
        {
            var response = await _httpClient.PostAsJsonAsync("api/Boats", boat);
            var result = await response.Content.ReadFromJsonAsync<ResponseData<Boat>>();
            return result ?? ResponseData<Boat>.ErrorResponse("Ошибка добавления лодки");
        }

        public async Task<ResponseData<Boat>> UpdateProductAsync(int id, Boat boat)
        {
            var response = await _httpClient.PutAsJsonAsync($"api/Boats/{id}", boat);
            var result = await response.Content.ReadFromJsonAsync<ResponseData<Boat>>();
            return result ?? ResponseData<Boat>.ErrorResponse("Ошибка обновления лодки");
        }

        public async Task<ResponseData<bool>> DeleteProductAsync(int id)
        {
            var response = await _httpClient.DeleteAsync($"api/Boats/{id}");
            var result = await response.Content.ReadFromJsonAsync<ResponseData<bool>>();
            return result ?? ResponseData<bool>.ErrorResponse("Ошибка удаления лодки");
        }
    }
}
