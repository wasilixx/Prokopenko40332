namespace Prokopenko.Domain.Entities
{
    public class Boat
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; } // Стоимость в белорусских рублях (BYN)
        public string? Image { get; set; }
        public int Power { get; set; } // Мощность в л.с.
        public double Length { get; set; } // Длина в метрах
        
        // Навигационные свойства
        public int CategoryId { get; set; }
        public Category? Category { get; set; }
    }
}
