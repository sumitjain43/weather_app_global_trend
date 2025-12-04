# Weather App with Caching

A weather application that fetches data from OpenWeatherMap API, caches it in memory and on disk, and provides both web interface and CLI access.

## Features

- Fetch weather data by city name or coordinates
- Cache data in memory and JSON file for persistence
- Web interface for user-friendly access
- REST API endpoints for programmatic access
- CLI tool for listing and viewing cached data
- Comprehensive error handling

## Setup and Run

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the server:
   ```bash
   npm start
   ```
   The server will run on http://localhost:3000

2. Open `index.html` in your browser to use the web interface

### Using the CLI

List all cached weather data:
```bash
npm run cli list
```

List with filters:
```bash
npm run cli list --city "London"
npm run cli list --country "US" --min-temp 20
```

Show detailed view by ID:
```bash
npm run cli show 12345
```

## API Endpoints

### POST /weather
Fetch and cache weather data.

**Request Body:**
- `city` (string): City name (e.g., "London")
- `lat` and `lon` (numbers): Coordinates

**Example:**
```bash
curl -X POST http://localhost:3000/weather \
  -H "Content-Type: application/json" \
  -d '{"city": "New York"}'
```

### GET /weather
List cached weather data with optional filters.

**Query Parameters:**
- `city` (string): Filter by city name (partial match)
- `country` (string): Filter by country code
- `minTemp` (number): Minimum temperature
- `maxTemp` (number): Maximum temperature

**Examples:**
```bash
curl "http://localhost:3000/weather"
curl "http://localhost:3000/weather?city=lon"
curl "http://localhost:3000/weather?country=US&minTemp=15"
```

### GET /weather/:id
Get detailed weather data by ID.

**Example:**
```bash
curl "http://localhost:3000/weather/2643743"
```

## Filters Implemented

- **City**: Partial match on city name (case-insensitive)
- **Country**: Exact match on country code (case-insensitive)
- **Temperature Range**: Filter by min/max temperature in Celsius

## Assumptions and Notes

- Weather data is cached indefinitely (no expiration implemented)
- API key is hardcoded (in production, use environment variables)
- Frontend assumes server is running on localhost:3000
- Cache file is `weather_cache.json` in the project root
- Error handling covers network failures, timeouts (10s), invalid API responses, and missing required fields
- Data validation ensures required fields (name, temp, weather) are present
- CLI reads from cache file directly (not from memory)

## Project Structure

- `server.js`: Express server with API endpoints and caching
- `cli.js`: Command-line interface for cache management
- `index.html`: Web interface
- `index.js`: Frontend JavaScript logic
- `index.css`: Styles for the web interface
- `weather_cache.json`: Persistent cache file (created automatically)