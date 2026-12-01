FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY Pamaplay.slnx ./
COPY src/Pamaplay.Core/Pamaplay.Core.csproj src/Pamaplay.Core/
COPY src/Pamaplay.Api/Pamaplay.Api.csproj src/Pamaplay.Api/
RUN dotnet restore src/Pamaplay.Api/Pamaplay.Api.csproj

COPY src/ src/
RUN dotnet publish src/Pamaplay.Api/Pamaplay.Api.csproj -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

COPY --from=build /app/publish .
USER app
ENTRYPOINT ["dotnet", "Pamaplay.Api.dll"]
