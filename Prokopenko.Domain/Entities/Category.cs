namespace Prokopenko.Domain.Entities
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string NormalizedName { get; set; } = string.Empty; // Для URL-сегментов
        
        // Навигационные свойства
        public List<Boat> Boats { get; set; } = new();
    }
}
