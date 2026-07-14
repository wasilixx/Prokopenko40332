using Prokopenko.Domain.Entities;
using Prokopenko.Domain.Models;

namespace Prokopenko.UI.Services
{
    public interface IProductService
    {
        Task<ResponseData<List<Boat>>> GetProductListAsync(string? categoryNormalizedName = null);
        Task<ResponseData<Boat>> GetProductByIdAsync(int id);
        Task<ResponseData<List<Category>>> GetCategoryListAsync();
        Task<ResponseData<Boat>> CreateProductAsync(Boat boat);
        Task<ResponseData<Boat>> UpdateProductAsync(int id, Boat boat);
        Task<ResponseData<bool>> DeleteProductAsync(int id);
    }
}
