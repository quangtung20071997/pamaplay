namespace Pamaplay.Core.DTOs;

public sealed record FamilyRewardDto
{
    public Guid Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string? Description { get; init; }
    public string Icon { get; init; } = "🎁";
    public int StarCost { get; init; }
    public bool IsRedeemed { get; init; }
    public DateTimeOffset? RedeemedAt { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public DateTimeOffset UpdatedAt { get; init; }
}

public sealed record CreateFamilyRewardRequest
{
    public required string Title { get; init; }
    public string? Description { get; init; }
    public string Icon { get; init; } = "🎁";
    public int StarCost { get; init; }
}

public sealed record UpdateFamilyRewardRequest
{
    public string? Title { get; init; }
    public string? Description { get; init; }
    public string? Icon { get; init; }
    public int? StarCost { get; init; }
}
