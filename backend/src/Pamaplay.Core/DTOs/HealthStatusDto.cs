namespace Pamaplay.Core.DTOs;

public sealed record HealthStatusDto
{
    public string Status { get; init; } = "ok";
    public string Service { get; init; } = "Pamaplay.Api";
    public string Version { get; init; } = "0.1.0";
    public DateTimeOffset Timestamp { get; init; } = DateTimeOffset.UtcNow;
}
