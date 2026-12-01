using System.Text.Json;
using System.Text.Json.Serialization;
using Pamaplay.Core.DTOs;

var builder = WebApplication.CreateBuilder(args);

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    options.SerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
});

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
    ?? ["http://localhost:4200"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy
            .WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();

app.UseCors("FrontendPolicy");

var apiV1 = app.MapGroup("/api/v1");

apiV1.MapGet("/health", () => Results.Ok(new HealthStatusDto
{
    Status = "ok",
    Service = "Pamaplay.Api",
    Version = "0.1.0",
    Timestamp = DateTimeOffset.UtcNow
}))
.WithName("GetHealth");

app.Run();
