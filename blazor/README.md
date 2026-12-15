# Blazor Sample App

A ASP.NET Core Blazor Web App built with .NET 10.

See the [parent project README](../README.md) for the rest of the boxing project.

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)

## Run

```powershell
cd blazor
dotnet run
```

The default URLs are:

- HTTPS: `https://localhost:7184`
- HTTP: `http://localhost:5185`

For hot reload:

```powershell
dotnet watch run
```

## Pages

- `/` - Home
- `/counter` - Interactive counter
- `/weather` - Streaming weather data
- `/todo` - In-memory todo list

## Build

```powershell
dotnet build
dotnet build -c Release
```
