/**
 * weatherAPI.js - API Communication Layer
 * 
 * This file handles all communication with the Visual Crossing Weather API.
 * It contains functions for making HTTP requests and handling API responses.
 * 
 * Purpose: Separate API logic from business logic and UI logic
 */


const API_CONFIG = {
    KEY: 'GCHQK9Q2NYZN6YWQQ6ZQP6XG3', // Free public API key
    BASE_URL: 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline',
    UNIT_GROUP: 'metric', // Use metric system (Celsius, km/h, etc.)
    CONTENT_TYPE: 'json',
    INCLUDE: 'current' // Only fetch current weather conditions
};


/**
 * Constructs the API URL for weather data request
 * 
 * @param {string} location - The location to fetch weather for
 * @returns {string} - Complete API URL with all parameters
 * 
 * Purpose: Centralizes URL construction logic and makes it reusable
 */


function buildWeatherUrl(location) {
    const encodedLocation = encodeURIComponent(location);
    const params = new URLSearchParams({
        unitGroup: API_CONFIG.UNIT_GROUP,
        key: API_CONFIG.KEY,
        contentType: API_CONFIG.CONTENT_TYPE,
        include: API_CONFIG.INCLUDE,
    })

    return `${API_CONFIG.BASE_URL}/${encodedLocation}?${params.toString()}`
}


/**
 * Fetches weather data from the Visual Crossing API
 * 
 * @param {string} location - The location to fetch weather for (city name, coordinates, etc.)
 * @returns {Promise<Object>} - Promise that resolves to the raw weather data from API
 * @throws {Error} - Throws error if API request fails
 * 
 * Purpose: 
 * - Makes the actual HTTP request to the weather API
 * - Handles network errors and HTTP status errors
 * - Returns raw API data for processing by other functions
 * - Uses async/await for clean asynchronous code
 */

async function fetchWeather(location) {
    const url = buildWeatherUrl(location);
    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Location not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('API key is invalid or expired.');
            } else if (response.status >= 500) {
                throw new Error('Weather service is temporarily unavailable. Please try again later.');
            } else {
                throw new Error(`Failed to fetch weather data (Error ${response.status})`);
            }
        }
        const data = await response.json();
        console.log('Raw API response:', data);
        return data;
    } catch (error) {
        console.error('API fetch error:', error);
        
        // Handle network errors (no internet, DNS issues, etc.)
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            throw new Error('Network error. Please check your internet connection and try again.');
        }
        
        // Re-throw our custom errors or create a generic one
        throw error.message ? error : new Error('An unexpected error occurred while fetching weather data.');

    }
}



/**
 * Validates that the API response contains the required data structure
 * 
 * @param {Object} data - Raw API response data
 * @returns {boolean} - True if data is valid, false otherwise
 * 
 * Purpose:
 * - Ensures the API response has the expected structure
 * - Prevents runtime errors when accessing nested properties
 * - Provides early error detection for malformed responses
 */


function validateAPIResponse(data) {
    return ( 
        data &&
        data.currentConditions &&
        data.resolvedAddress &&
        typeof data.currentConditions.temp === 'number'
    );
}

