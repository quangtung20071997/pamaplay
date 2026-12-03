using System.Text.Json.Serialization;

namespace Pamaplay.Core.DTOs;

[JsonConverter(typeof(JsonStringEnumConverter<GameMode>))]
public enum GameMode
{
    [JsonStringEnumMemberName("split_screen_race")]
    SplitScreenRace,
    [JsonStringEnumMemberName("cooperative")]
    Cooperative
}

[JsonConverter(typeof(JsonStringEnumConverter<FamilyGameId>))]
public enum FamilyGameId
{
    [JsonStringEnumMemberName("tidy")] Tidy,
    [JsonStringEnumMemberName("pairs")] Pairs
}

[JsonConverter(typeof(JsonStringEnumConverter<FamilyOutcome>))]
public enum FamilyOutcome
{
    [JsonStringEnumMemberName("completed")] Completed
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
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public MatchWinner? Winner { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ChildScore { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ParentScore { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ChildCorrectCount { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ChildWrongCount { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ParentCorrectCount { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? ParentWrongCount { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public FamilyGameId? GameId { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public FamilyOutcome? Outcome { get; init; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public int? CompletedTasks { get; init; }
    public int HintsUsed { get; init; }
    public int StarsEarned { get; init; }
    public int DurationSeconds { get; init; }
    public DateTimeOffset PlayedAt { get; init; }
}
