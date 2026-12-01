using System.Text.Json.Serialization;

namespace Pamaplay.Core.DTOs;

[JsonConverter(typeof(JsonStringEnumConverter<PlayerRole>))]
public enum PlayerRole
{
    [JsonStringEnumMemberName("child")]
    Child,

    [JsonStringEnumMemberName("parent")]
    Parent
}

public sealed record PlayerProfileDto
{
    public Guid Id { get; init; }
    public string ChildName { get; init; } = string.Empty;
    public string ParentName { get; init; } = string.Empty;
    public string ChildAvatar { get; init; } = "🐣";
    public string ParentAvatar { get; init; } = "🦁";
    public int TotalStars { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }
}
