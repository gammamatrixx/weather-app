/**
 * weatherData.js - Data Processing and Business Logic
 * 
 * This file handles all data transformation, processing, and business logic.
 * It takes raw API data and converts it into clean, structured data for the UI.
 * 
 * Purpose: Separate data processing from API calls and UI manipulation
 */

/**
 * Processes raw weather API data into a clean, structured format
 * 
 * @param {Object} rawData - Raw data from the weather API
 * @returns {Object} - Processed weather data object with only needed properties
 * @throws {Error} - Throws error if data is invalid or missing required fields
 * 
 * Purpose:
 * - Transforms raw API response into a consistent data structure
 * - Extracts only the data needed by the application
 * - Provides default values for missing optional data
 * - Makes the data structure independent of the specific API format
 */
function processWeatherData(rawData) {
    // Validate the raw data first
    if (!validateWeatherData(rawData)) {
        throw new Error('Invalid weather data received from API');
    }
    
    const current = rawData.currentConditions;
    const location = rawData.resolvedAddress;
    
    // Create a clean, structured data object
    const processedData = {
        // Location information
        location: location,
        
        // Temperature data (in Celsius from API)
        temperature: Math.round(current.temp * 10) / 10, // Round to 1 decimal
        feelsLike: Math.round(current.feelslike * 10) / 10,
        
        // Weather conditions
        conditions: current.conditions || 'Unknown',
        icon: current.icon || 'unknown',
        
        // Environmental data
        humidity: Math.round(current.humidity || 0),
        windSpeed: Math.round((current.windspeed || 0) * 10) / 10,
        visibility: Math.round((current.visibility || 0) * 10) / 10,
        pressure: Math.round(current.pressure || 0),
        uvIndex: current.uvindex !== undefined ? Math.round(current.uvindex) : null,
        
        // Metadata
        timestamp: new Date().toISOString(),
        source: 'Visual Crossing Weather API'
    };
    
    console.log('Processed weather data:', processedData);
    return processedData;
}

/**
 * Converts temperature from Celsius to Fahrenheit
 * 
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} - Temperature in Fahrenheit
 * 
 * Purpose:
 * - Handles temperature unit conversion
 * - Used when user toggles to Fahrenheit display
 * - Centralizes the conversion formula for consistency
 */
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

/**
 * Converts temperature from Fahrenheit to Celsius
 * 
 * @param {number} fahrenheit - Temperature in Fahrenheit
 * @returns {number} - Temperature in Celsius
 * 
 * Purpose:
 * - Reverse conversion for completeness
 * - Currently not used but available for future features
 */
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}

/**
 * Formats temperature with appropriate unit symbol
 * 
 * @param {number} temperature - Temperature value
 * @param {string} unit - Unit ('celsius' or 'fahrenheit')
 * @returns {string} - Formatted temperature string (e.g., "25°C", "77°F")
 * 
 * Purpose:
 * - Provides consistent temperature formatting across the app
 * - Handles rounding and unit symbols
 * - Makes temperature display logic reusable
 */
function formatTemperature(temperature, unit = 'celsius') {
    const symbol = unit === 'celsius' ? '°C' : '°F';
    const roundedTemp = Math.round(temperature);
    return `${roundedTemp}${symbol}`;
}

/**
 * Converts temperature based on the specified unit
 * 
 * @param {number} celsiusTemp - Temperature in Celsius (from API)
 * @param {string} targetUnit - Target unit ('celsius' or 'fahrenheit')
 * @returns {number} - Temperature in the target unit
 * 
 * Purpose:
 * - Centralized temperature conversion logic
 * - Used by UI functions to display temperatures in user's preferred unit
 * - Handles the logic of when to convert vs when to use original value
 */
function convertTemperature(celsiusTemp, targetUnit) {
    if (targetUnit === 'fahrenheit') {
        return celsiusToFahrenheit(celsiusTemp);
    }
    return celsiusTemp; // Return original Celsius value
}

/**
 * Determines weather category for styling purposes
 * 
 * @param {string} conditions - Weather conditions string from API
 * @returns {string} - Weather category ('clear', 'cloudy', 'rainy', 'snowy', 'stormy')
 * 
 * Purpose:
 * - Maps API weather conditions to app's visual themes
 * - Used to determine background colors and styling
 * - Provides consistent categorization logic
 * - Handles various API condition strings and maps them to fewer categories
 */
function getWeatherCategory(conditions) {
    const conditionsLower = conditions.toLowerCase();
    
    // Check for clear/sunny weather
    if (conditionsLower.includes('clear') || 
        conditionsLower.includes('sunny') || 
        conditionsLower.includes('fair')) {
        return 'clear';
    }
    
    // Check for cloudy weather
    if (conditionsLower.includes('cloud') || 
        conditionsLower.includes('overcast') || 
        conditionsLower.includes('partly')) {
        return 'cloudy';
    }
    
    // Check for rainy weather
    if (conditionsLower.includes('rain') || 
        conditionsLower.includes('drizzle') || 
        conditionsLower.includes('shower')) {
        return 'rainy';
    }
    
    // Check for snowy weather
    if (conditionsLower.includes('snow') || 
        conditionsLower.includes('blizzard') || 
        conditionsLower.includes('sleet')) {
        return 'snowy';
    }
    
    // Check for stormy weather
    if (conditionsLower.includes('storm') || 
        conditionsLower.includes('thunder') || 
        conditionsLower.includes('lightning')) {
        return 'stormy';
    }
    
    // Default to cloudy for unknown conditions
    return 'cloudy';
}

/**
 * Creates a weather summary object with formatted data
 * 
 * @param {Object} weatherData - Processed weather data
 * @param {string} unit - Temperature unit preference
 * @returns {Object} - Weather summary with formatted values
 * 
 * Purpose:
 * - Creates display-ready data for the UI
 * - Handles all formatting in one place
 * - Reduces the complexity of UI update functions
 * - Provides a clean interface between data and presentation
 */
function createWeatherSummary(weatherData, unit = 'celsius') {
    return {
        location: weatherData.location,
        temperature: formatTemperature(convertTemperature(weatherData.temperature, unit), unit),
        feelsLike: formatTemperature(convertTemperature(weatherData.feelsLike, unit), unit),
        conditions: weatherData.conditions,
        humidity: `${weatherData.humidity}%`,
        windSpeed: `${weatherData.windSpeed} km/h`,
        visibility: `${weatherData.visibility} km`,
        pressure: `${weatherData.pressure} mb`,
        uvIndex: weatherData.uvIndex !== null ? weatherData.uvIndex.toString() : 'N/A',
        category: getWeatherCategory(weatherData.conditions)
    };
}