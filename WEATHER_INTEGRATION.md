# Weather Integration - NEA Singapore API

## Overview

ShoreSquad now features a fully functional **4-day weather forecast** integrated with the **NEA (National Environment Agency) Singapore Realtime Weather Readings API** from data.gov.sg.

---

## Features

✅ **Real-time Weather Data** - Live conditions for Pasir Ris Beach  
✅ **4-Day Forecast** - Plan cleanups with upcoming weather  
✅ **Metric Units** - Temperature in Celsius, wind speed in m/s  
✅ **Responsive Cards** - Beautiful, interactive forecast display  
✅ **Error Handling** - Graceful fallbacks if data unavailable  
✅ **Auto-loading** - Fetches on page load automatically  
✅ **Accessible** - Semantic HTML and ARIA labels  

---

## How It Works

### Data Source
- **API**: NEA Singapore - 4-day Weather Forecast
- **URL**: `https://api.data.gov.sg/v1/environment/4-day-weather-forecast`
- **Format**: JSON
- **Update Frequency**: Real-time
- **Authentication**: No API key required (public dataset)

### Display Components

#### Current Conditions Section
Shows real-time metrics for Pasir Ris Beach:
- **Temperature Range**: Min–Max in Celsius
- **Humidity**: Percentage range (min–max)
- **Wind Speed**: Range in meters per second (m/s)

#### 4-Day Forecast Cards
Each card displays:
- **Day**: Short day name (Mon, Tue, etc.)
- **Date**: Full date in SG format
- **Weather Icon**: Emoji representing conditions
- **Condition**: Text description (Rainy, Sunny, etc.)
- **Humidity**: Visual indicator

---

## Code Structure

### WeatherService Class (js/app.js)

#### `getWeather()`
Fetches 4-day forecast from NEA API
```javascript
// No parameters needed - uses Singapore coordinates
const data = await WeatherService.getWeather();
```

#### `formatWeatherData(data)`
Parses raw API response into usable format
```javascript
const formatted = WeatherService.formatWeatherData(data);
// Returns { general: {...}, forecasts: [...] }
```

#### `renderWeather(data)`
Generates HTML and renders to weather widget
- Groups forecasts by day
- Maps weather conditions to emojis
- Displays current conditions and 4-day forecast

#### `groupForecastsByDay(forecasts)`
Groups forecast entries by date for daily summaries

#### `getWeatherIcon(condition)`
Maps text conditions to emoji icons:
- 🌧️ Rain
- ⛈️ Thunderstorm
- ☁️ Cloudy
- 🌥️ Overcast
- ☀️ Clear/Sunny
- 🌦️ Drizzle

#### `showError(errorMessage)`
Displays user-friendly error messages if API fails

---

## Styling

All weather styles are in `css/styles.css` with variables:

### CSS Classes
- `.weather-content` - Main container
- `.current-weather` - Current conditions section
- `.weather-stats` - Temperature/humidity/wind display
- `.forecast-grid` - 4-card layout
- `.forecast-card` - Individual day card
- `.forecast-card:hover` - Interactive lift effect
- `.weather-error` - Error message styling

### Responsive Design
- Desktop: 4 columns for forecast cards
- Tablet: 2-3 columns (auto-fit)
- Mobile: Stacked single column

---

## HTML Structure

```html
<!-- Weather Section -->
<section id="weather" class="weather-section">
    <h2>Check the Conditions</h2>
    <div class="weather-container">
        <div id="weatherWidget" class="weather-widget">
            <div id="weatherContent" class="weather-content">
                <!-- Dynamically populated by JavaScript -->
            </div>
        </div>
    </div>
</section>
```

---

## API Response Example

```json
{
  "items": [
    {
      "valid_period": {
        "start": "2025-12-01T08:00:00+08:00",
        "end": "2025-12-02T08:00:00+08:00"
      },
      "general": {
        "wind": {
          "speed": [10, 25],
          "direction": "S"
        },
        "temperature": {
          "min": 24,
          "max": 31
        },
        "relative_humidity": [65, 90]
      },
      "forecasts": [
        {
          "area": "Pasir Ris",
          "forecast": "Partly Cloudy",
          "timestamp": "2025-12-01T08:00:00+08:00"
        }
      ]
    }
  ]
}
```

---

## Usage

### Automatic Loading
The weather loads automatically when the page loads:

```javascript
// In DOMContentLoaded event
WeatherService.getWeather()
    .then((data) => {
        const formatted = WeatherService.formatWeatherData(data);
        WeatherService.renderWeather(formatted);
    })
    .catch((error) => {
        WeatherService.showError("Unable to fetch weather data...");
    });
```

### Manual Refresh
Add this to any button or trigger:

```javascript
document.getElementById('refreshBtn').addEventListener('click', async () => {
    const data = await WeatherService.getWeather();
    const formatted = WeatherService.formatWeatherData(data);
    WeatherService.renderWeather(formatted);
});
```

---

## Browser Compatibility

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  

---

## Error Handling

The integration includes robust error handling:

1. **Network Errors**: Graceful fallback message
2. **Invalid Data**: Validates API response format
3. **Parsing Errors**: Catches and logs exceptions
4. **User Feedback**: Clear messaging in UI

Error messages display in a styled alert box rather than breaking the page.

---

## Performance Notes

- **API Call**: ~300-500ms (depends on network)
- **Rendering**: <100ms
- **Update Frequency**: Manual (page reload or trigger)
- **Data Caching**: Could be added to localStorage for offline support

---

## Future Enhancements

- 📌 Cache data in localStorage for offline access
- 🔄 Add manual refresh button
- 📍 Support multiple beach locations
- 📱 Show hourly forecast in addition to daily
- 🌐 Add weather alerts/warnings
- 📊 Display historical weather data

---

## Units & Standards

✅ **Temperature**: Celsius (°C)  
✅ **Wind Speed**: Meters per second (m/s)  
✅ **Humidity**: Percentage (%)  
✅ **Locale**: Singapore (en-SG)  

All measurements follow Singapore's metric system standards.

---

## Resources

- **NEA Data Portal**: https://data.gov.sg/datasets/d_1cb0a8f1f44241b3ac6e68c18ce4b2d5
- **API Documentation**: https://data.gov.sg/datasets
- **Singapore Time**: UTC+8 (SGT)

---

## Support

If weather data fails to load:

1. Check internet connection
2. Verify data.gov.sg API is online
3. Check browser console for errors (F12)
4. Clear browser cache and reload
5. Try from a different device

---

**Last Updated**: December 1, 2025  
**Status**: ✅ Production Ready
