using System.Text.Json.Serialization;

namespace Pamaplay.Core.DTOs;

[JsonConverter(typeof(JsonStringEnumConverter<GameMode>))]
public enum GameMode
{
    [JsonStringEnumMemberName("split_screen_race")]
    SplitScreenRace
}

[JsonConverter(typeof(JsonStringEnumConverter<MatchWinner>))]
public enum MatchWinner
{
    [JsonStringEnumMemberName("child")]
    Child,

    [JsonStringEnumMemberName("parent")]
    Parent,

    [JsonStringEnumMemberName("draw")]
    Draw
}

public sealed record MatchResultDto
{
    public Guid Id { get; init; }
    public GameMode Mode { get; init; } = GameMode.SplitScreenRace;
    public MatchWinner Winner { get; init; }
    public int ChildScore { get; init; }
    public int ParentScore { get; init; }
    public int ChildCorrectCount { get; init; }
    public int ChildWrongCount { get; init; }
    public int ParentCorrectCount { get; init; }
    public int ParentWrongCount { get; init; }
    public int HintsUsed { get; init; }
    public int StarsEarned { get; init; }
    public int DurationSeconds { get; init; }
    public DateTimeOffset PlayedAt { get; init; }
}
