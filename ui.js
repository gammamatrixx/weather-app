/**
 * ui.js - User Interface Management
 * 
 * This file handles all DOM manipulation and user interface updates.
 * It manages the visual state of the application and user interactions.
 * 
 * Purpose: Separate UI logic from business logic and API calls
 */

// DOM element references - cached for performance and convenience
const UI_ELEMENTS = {
    // Form elements
    form: null,
    locationInput: null,
    celsiusBtn: null,
    fahrenheitBtn: null,

    // Display elements
    loading: null,
    errorMessage: null,
    weatherDisplay: null,

    // Weather data display elements
    locationName: null,
    temperature: null,
    weatherDescription: null,
    feelsLike: null,
    humidity: null,
    windSpeed: null,
    visibility: null,
    pressure: null,
    uvIndex: null,
}


/**
 * Initializes UI elements by caching DOM references
 * 
 * Purpose:
 * - Improves performance by caching DOM queries
 * - Provides a single place to manage element references
 * - Makes the code more maintainable
 * - Should be called when the DOM is ready
 */

function initializeUIElements() {
    // Cache form elements
    UI_ELEMENTS.form = document.getElementById('weather-form');
    UI_ELEMENTS.locationInput = document.getElementById('location-input');
    UI_ELEMENTS.celsiusBtn = document.getElementById('celsius-btn');
    UI_ELEMENTS.fahrenheitBtn = document.getElementById('fahrenheit-btn');

    // Cache display elements
    UI_ELEMENTS.loading = document.getElementById('loading');
    UI_ELEMENTS.errorMessage = document.getElementById('error-message');
    UI_ELEMENTS.weatherDisplay = document.getElementById('weather-display');

    // Cache weather data elements
    UI_ELEMENTS.locationName = document.getElementById('location-name');
    UI_ELEMENTS.temperature = document.getElementById('temperature');
    UI_ELEMENTS.weatherDescription = document.getElementById('weather-description');
    UI_ELEMENTS.feelsLike = document.getElementById('feels-like');
    UI_ELEMENTS.humidity = document.getElementById('humidity');
    UI_ELEMENTS.windSpeed = document.getElementById('wind-speed');
    UI_ELEMENTS.visibility = document.getElementById('visibility');
    UI_ELEMENTS.pressure = document.getElementById('pressure');
    UI_ELEMENTS.uvIndex = document.getElementById('uv-index');
}

/**
 * Shows the loading spinner and message
 * 
 * Purpose:
 * - Provides visual feedback that a request is in progress
 * - Improves user experience during API calls
 * - Prevents user confusion during wait times
 */

function showLoading() {
    if(UI_ELEMENTS.loading){
        UI_ELEMENTS.loading.classList.remove('hidden');
    }
}

/**
 * Hides the loading spinner and message
 * 
 * Purpose:
 * - Removes loading state when request is complete
 * - Should be called after successful or failed API requests
 */
function hideLoading() {
    if (UI_ELEMENTS.loading) {
        UI_ELEMENTS.loading.classList.add('hidden');
    }
}


/**
 * Displays an error message to the user
 * 
 * @param {string} message - Error message to display
 * 
 * Purpose:
 * - Shows user-friendly error messages
 * - Handles different types of errors (network, API, validation)
 * - Provides consistent error display throughout the app
 */
function showError(message) {
    if (UI_ELEMENTS.errorMessage) {
        UI_ELEMENTS.errorMessage.textContent = message;
        UI_ELEMENTS.errorMessage.classList.remove('hidden');
    }
}

/**
 * Hides the error message
 * 
 * Purpose:
 * - Clears previous error messages
 * - Should be called before making new requests
 * - Prevents old errors from confusing users
 */
function hideError() {
    if (UI_ELEMENTS.errorMessage) {
        UI_ELEMENTS.errorMessage.classList.add('hidden');
    }
}

/**
 * Shows the weather display section
 * 
 * Purpose:
 * - Makes the weather data visible after successful API call
 * - Part of the main application flow
 */
function showWeatherDisplay() {
    if (UI_ELEMENTS.weatherDisplay) {
        UI_ELEMENTS.weatherDisplay.classList.remove('hidden');
    }
}

/**
 * Hides the weather display section
 * 
 * Purpose:
 * - Hides weather data when making new requests
 * - Prevents showing stale data during loading
 */
function hideWeatherDisplay() {
    if (UI_ELEMENTS.weatherDisplay) {
        UI_ELEMENTS.weatherDisplay.classList.add('hidden');
    }
}



/**
 * Updates the weather display with formatted weather data
 * 
 * @param {Object} weatherSummary - Formatted weather data object
 * 
 * Purpose:
 * - Updates all weather-related DOM elements with new data
 * - Uses pre-formatted data to simplify DOM updates
 * - Centralizes all weather display logic
 * - Handles missing data gracefully
 */
function updateWeatherDisplay(weatherSummary) {
    // Update main weather information
    if (UI_ELEMENTS.locationName) {
        UI_ELEMENTS.locationName.textContent = weatherSummary.location;
    }
    
    if (UI_ELEMENTS.temperature) {
        UI_ELEMENTS.temperature.textContent = weatherSummary.temperature;
    }
    
    if (UI_ELEMENTS.weatherDescription) {
        UI_ELEMENTS.weatherDescription.textContent = weatherSummary.conditions;
    }
    
    // Update detailed weather information
    if (UI_ELEMENTS.feelsLike) {
        UI_ELEMENTS.feelsLike.textContent = weatherSummary.feelsLike;
    }
    
    if (UI_ELEMENTS.humidity) {
        UI_ELEMENTS.humidity.textContent = weatherSummary.humidity;
    }
    
    if (UI_ELEMENTS.windSpeed) {
        UI_ELEMENTS.windSpeed.textContent = weatherSummary.windSpeed;
    }
    
    if (UI_ELEMENTS.visibility) {
        UI_ELEMENTS.visibility.textContent = weatherSummary.visibility;
    }
    
    if (UI_ELEMENTS.uvIndex) {
        UI_ELEMENTS.uvIndex.textContent = weatherSummary.uvIndex;
    }
    
    if (UI_ELEMENTS.pressure) {
        UI_ELEMENTS.pressure.textContent = weatherSummary.pressure;
    }
}


/**
 * Updates the visual theme based on weather conditions
 * 
 * @param {string} category - Weather category ('clear', 'cloudy', 'rainy', 'snowy', 'stormy')
 * 
 * Purpose:
 * - Changes the background gradient based on weather
 * - Provides visual feedback that matches the weather conditions
 * - Enhances user experience with dynamic theming
 * - Makes the app more engaging and intuitive
 */
function updateWeatherTheme(category) {
    const body = document.body;
    
    // Remove all existing weather theme classes
    const weatherClasses = ['clear', 'cloudy', 'rainy', 'snowy', 'stormy'];
    weatherClasses.forEach(weatherClass => {
        body.classList.remove(weatherClass);
    });
    
    // Add the new weather theme class
    if (weatherClasses.includes(category)) {
        body.classList.add(category);
        console.log(`Theme updated to: ${category}`);
    }
}

/**
 * Updates the unit toggle buttons' active state
 * 
 * @param {string} unit - Current unit ('celsius' or 'fahrenheit')
 * 
 * Purpose:
 * - Shows which temperature unit is currently active
 * - Provides visual feedback for user's selection
 * - Maintains UI consistency
 */
function updateUnitButtons(unit) {
    if (UI_ELEMENTS.celsiusBtn && UI_ELEMENTS.fahrenheitBtn) {
        // Update button states based on current unit
        if (unit === 'celsius') {
            UI_ELEMENTS.celsiusBtn.classList.add('active');
            UI_ELEMENTS.fahrenheitBtn.classList.remove('active');
        } else {
            UI_ELEMENTS.celsiusBtn.classList.remove('active');
            UI_ELEMENTS.fahrenheitBtn.classList.add('active');
        }
    }
}



/**
 * Gets the current location input value
 * 
 * @returns {string} - Trimmed location string from input
 * 
 * Purpose:
 * - Retrieves user's location input
 * - Trims whitespace for clean data
 * - Provides a simple interface for getting user input
 */
function getLocationInput() {
    if (UI_ELEMENTS.locationInput) {
        return UI_ELEMENTS.locationInput.value.trim();
    }
    return '';
}

/**
 * Sets the location input value
 * 
 * @param {string} location - Location string to set
 * 
 * Purpose:
 * - Allows programmatic setting of location input
 * - Used for default location or clearing the input
 */
function setLocationInput(location) {
    if (UI_ELEMENTS.locationInput) {
        UI_ELEMENTS.locationInput.value = location;
    }
}

/**
 * Disables the form submit button
 * 
 * Purpose:
 * - Prevents multiple simultaneous API requests
 * - Provides visual feedback during request processing
 * - Improves user experience and prevents errors
 */
function disableSubmitButton() {
    const submitButton = UI_ELEMENTS.form?.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = true;
    }
}

/**
 * Enables the form submit button
 * 
 * Purpose:
 * - Re-enables the button after request completion
 * - Should be called after successful or failed requests
 */
function enableSubmitButton() {
    const submitButton = UI_ELEMENTS.form?.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = false;
    }
}

/**
 * Clears all weather display data
 * 
 * Purpose:
 * - Resets the display before showing new data
 * - Prevents flickering of old data
 * - Ensures clean state between searches
 */
function clearWeatherDisplay() {
    const elements = [
        UI_ELEMENTS.locationName,
        UI_ELEMENTS.temperature,
        UI_ELEMENTS.weatherDescription,
        UI_ELEMENTS.feelsLike,
        UI_ELEMENTS.humidity,
        UI_ELEMENTS.windSpeed,
        UI_ELEMENTS.visibility,
        UI_ELEMENTS.uvIndex,
        UI_ELEMENTS.pressure
    ];
    
    elements.forEach(element => {
        if (element) {
            element.textContent = '';
        }
    });
}

/**
 * Validates the location input
 * 
 * @returns {boolean} - True if input is valid, false otherwise
 * 
 * Purpose:
 * - Checks if user has entered a location
 * - Provides early validation before API call
 * - Prevents unnecessary API requests
 */
function validateLocationInput() {
    const location = getLocationInput();
    
    if (!location) {
        showError('Please enter a location');
        return false;
    }
    
    if (location.length < 2) {
        showError('Location must be at least 2 characters');
        return false;
    }
    
    return true;
}

/**
 * Handles the complete UI update flow for displaying weather
 * 
 * @param {Object} weatherSummary - Formatted weather data
 * 
 * Purpose:
 * - Orchestrates all UI updates in the correct order
 * - Provides a single function to show weather data
 * - Ensures consistent UI updates
 * - Reduces code duplication in main app logic
 */
function displayWeather(weatherSummary) {
    hideLoading();
    hideError();
    clearWeatherDisplay();
    updateWeatherDisplay(weatherSummary);
    updateWeatherTheme(weatherSummary.category);
    showWeatherDisplay();
    enableSubmitButton();
}

/**
 * Handles the complete UI update flow for errors
 * 
 * @param {string} errorMessage - Error message to display
 * 
 * Purpose:
 * - Orchestrates error display in the correct order
 * - Provides a single function to show errors
 * - Ensures consistent error handling UI
 */
function displayError(errorMessage) {
    hideLoading();
    hideWeatherDisplay();
    showError(errorMessage);
    enableSubmitButton();
}

/**
 * Prepares the UI for a new weather request
 * 
 * Purpose:
 * - Sets up UI state before making API call
 * - Provides consistent starting state for requests
 * - Improves user experience with immediate feedback
 */
function prepareForRequest() {
    hideError();
    hideWeatherDisplay();
    showLoading();
    disableSubmitButton();
}