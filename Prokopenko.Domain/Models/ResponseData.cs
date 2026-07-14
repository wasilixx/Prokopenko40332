namespace Prokopenko.Domain.Models
{
    public class ResponseData<T>
    {
        public bool Success { get; set; } = true;
        public string? ErrorMessage { get; set; }
        public T? Data { get; set; }

        public static ResponseData<T> SuccessResponse(T data)
        {
            return new ResponseData<T> { Success = true, Data = data };
        }

        public static ResponseData<T> ErrorResponse(string message, T? data = default)
        {
            return new ResponseData<T> { Success = false, ErrorMessage = message, Data = data };
        }
    }
}
