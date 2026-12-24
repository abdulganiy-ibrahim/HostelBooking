# Runtime image for running the published API
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
EXPOSE 8080

# SDK image for restoring and building the API
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["HostelBooking.Api.csproj", "./"]
RUN dotnet restore "HostelBooking.Api.csproj"

COPY . .
RUN dotnet publish "HostelBooking.Api.csproj" \
    -c Release \
    -o /app/publish \
    --no-restore

# Copy only the published application into the runtime image
FROM runtime AS final
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://0.0.0.0:8080

ENTRYPOINT ["dotnet", "HostelBooking.Api.dll"]