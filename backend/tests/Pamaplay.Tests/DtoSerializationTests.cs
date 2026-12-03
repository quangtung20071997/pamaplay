using System.Text.Json;
using Pamaplay.Core.DTOs;
using Xunit;

namespace Pamaplay.Tests;

public class DtoSerializationTests
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    [Fact]
    public void MatchResultDto_ShouldSerialize_MatchingFrontendContract()
    {
        var id = Guid.NewGuid();
        var playedAt = new DateTimeOffset(2026, 12, 1, 14, 30, 0, TimeSpan.Zero);

        var dto = new MatchResultDto
        {
            Id = id,
            Mode = GameMode.SplitScreenRace,
            Winner = MatchWinner.Child,
            ChildScore = 10,
            ParentScore = 8,
            ChildCorrectCount = 10,
            ChildWrongCount = 2,
            ParentCorrectCount = 8,
            ParentWrongCount = 1,
            HintsUsed = 1,
            StarsEarned = 5,
            DurationSeconds = 180,
            PlayedAt = playedAt
        };

        var json = JsonSerializer.Serialize(dto, JsonOptions);

        Assert.Contains($"\"id\":\"{id}\"", json);
        Assert.Contains("\"mode\":\"split_screen_race\"", json);
        Assert.Contains("\"winner\":\"child\"", json);
        Assert.Contains("\"playedAt\":\"2026-12-01T14:30:00+00:00\"", json);
    }

    [Theory]
    [InlineData("tidy", FamilyGameId.Tidy)]
    [InlineData("pairs", FamilyGameId.Pairs)]
    public void CooperativeResultsHaveACommonOutcome(string key, FamilyGameId game)
    {
        var dto = new MatchResultDto { Id = Guid.NewGuid(), Mode = GameMode.Cooperative,
            GameId = game, Outcome = FamilyOutcome.Completed, CompletedTasks = 3, StarsEarned = 5 };
        var json = JsonSerializer.Serialize(dto, JsonOptions);
        Assert.Contains("\"mode\":\"cooperative\"", json);
        Assert.Contains($"\"gameId\":\"{key}\"", json);
        Assert.Contains("\"outcome\":\"completed\"", json);
        Assert.DoesNotContain("\"winner\"", json);
        Assert.Equal(dto, JsonSerializer.Deserialize<MatchResultDto>(json, JsonOptions));
    }

    [Fact]
    public void FamilyRewardDto_ShouldRoundTrip_Correctly()
    {
        var reward = new FamilyRewardDto
        {
            Id = Guid.NewGuid(),
            Title = "Đi ăn kem cuối tuần",
            Icon = "🍦",
            StarCost = 50,
            IsRedeemed = false,
            RedeemedAt = null,
            CreatedAt = DateTimeOffset.UtcNow,
            UpdatedAt = DateTimeOffset.UtcNow
        };

        var json = JsonSerializer.Serialize(reward, JsonOptions);
        var restored = JsonSerializer.Deserialize<FamilyRewardDto>(json, JsonOptions);

        Assert.NotNull(restored);
        Assert.Equal(reward.Id, restored.Id);
        Assert.Equal("Đi ăn kem cuối tuần", restored.Title);
        Assert.Equal(50, restored.StarCost);
        Assert.False(restored.IsRedeemed);
    }
}
