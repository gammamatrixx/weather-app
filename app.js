/**
 * app.js - Main Application Logic and Controller
 * 
 * This is the main application file that coordinates all other modules.
 * It handles user interactions, orchestrates data flow, and manages application state.
 * 
 * Purpose: Acts as the controller that ties together API, data processing, and UI
 */

// ===== APPLICATION STATE =====
/**
 * Global application state object
 * 
 * Purpose:
 * - Stores the current state of the application
 * - Keeps track of user preferences (temperature unit)
 * - Caches weather data to avoid unnecessary API calls
 * - Provides a single source of truth for application data
 */

const APP_STATE = {
    currentUnit: 'celsius',        // User's temperature unit preference
    weatherData: null,             // Cached processed weather data
    isLoading: false,              // Tracks if a request is in progress
    lastLocation: null             // Tracks the last searched location
};

// ===== INITIALIZATION =====
/**
 * Initializes the application when DOM is ready
 * 
 * Purpose:
 * - Sets up all event listeners
 * - Initializes UI elements
 * - Loads default weather data
 * - Entry point for the application
 */
function initializeApp() {
    console.log('Initializing Weather App...');
    
    // Initialize UI element references
    initializeUIElements();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load default location weather
    loadDefaultWeather();
    
    console.log('Weather App initialized successfully');
}


function setupEventListeners() {
    // Form submission - search for weather
    if (UI_ELEMENTS.form) {
        UI_ELEMENTS.form.addEventListener('submit', handleFormSubmit);
    }
    
    // Celsius button - switch to Celsius
    if (UI_ELEMENTS.celsiusBtn) {
        UI_ELEMENTS.celsiusBtn.addEventListener('click', () => handleUnitChange('celsius'));
    }
    
    // Fahrenheit button - switch to Fahrenheit
    if (UI_ELEMENTS.fahrenheitBtn) {
        UI_ELEMENTS.fahrenheitBtn.addEventListener('click', () => handleUnitChange('fahrenheit'));
    }
}

// ===== EVENT HANDLERS =====
/**
 * Handles form submission to search for weather
 * 
 * @param {Event} event - Form submit event
 * 
 * Purpose:
 * - Main user interaction handler
 * - Orchestrates the entire weather fetch and display flow
 * - Prevents default form submission behavior
 * - Coordinates API call, data processing, and UI updates
 */
async function handleFormSubmit(event) {
    event.preventDefault(); // Prevent page reload
    
    // Validate user input
    if (!validateLocationInput()) {
        return;
    }
    
    // Prevent multiple simultaneous requests
    if (APP_STATE.isLoading) {
        console.log('Request already in progress, ignoring submission');
        return;
    }
    
    const location = getLocationInput();
    console.log(`Searching weather for: ${location}`);
    
    // Update UI to show loading state
    prepareForRequest();
    APP_STATE.isLoading = true;
    
    try {
        // Step 1: Fetch raw data from API
        const rawData = await fetchWeatherData(location);
        
        // Step 2: Process the raw data into a clean format
        const processedData = processWeatherData(rawData);
        
        // Step 3: Cache the processed data
        APP_STATE.weatherData = processedData;
        APP_STATE.lastLocation = location;
        
        // Step 4: Create a formatted summary for display
        const weatherSummary = createWeatherSummary(processedData, APP_STATE.currentUnit);
        
        // Step 5: Update the UI with the weather data
        displayWeather(weatherSummary);
        
        console.log('Weather data displayed successfully');
        
    } catch (error) {
        // Handle any errors that occurred during the process
        console.error('Error in weather fetch process:', error);
        displayError(error.message || 'An unexpected error occurred');
        
    } finally {
        // Always reset loading state when done
        APP_STATE.isLoading = false;
    }
}

/**
 * Handles temperature unit change (Celsius/Fahrenheit toggle)
 * 
 * @param {string} newUnit - The new unit to switch to ('celsius' or 'fahrenheit')
 * 
 * Purpose:
 * - Updates temperature display when user toggles units
 * - Re-displays existing data with new unit (no API call needed)
 * - Updates button states to reflect current selection
 * - Provides instant feedback without re-fetching data
 */
function handleUnitChange(newUnit) {
    // Don't do anything if already on this unit
    if (APP_STATE.currentUnit === newUnit) {
        return;
    }
    
    console.log(`Changing unit from ${APP_STATE.currentUnit} to ${newUnit}`);
    
    // Update application state
    APP_STATE.currentUnit = newUnit;
    
    // Update button visual states
    updateUnitButtons(newUnit);
    
    // If we have cached weather data, re-display it with the new unit
    if (APP_STATE.weatherData) {
        const weatherSummary = createWeatherSummary(APP_STATE.weatherData, newUnit);
        updateWeatherDisplay(weatherSummary);
        console.log('Display updated with new temperature unit');
    }
}

// ===== UTILITY FUNCTIONS =====
/**
 * Loads weather for a default location on app startup
 * 
 * Purpose:
 * - Provides immediate content when app loads
 * - Improves user experience by showing example data
 * - Demonstrates app functionality without user input
 * - Can be customized to use user's geolocation in future
 */
function loadDefaultWeather() {
    const defaultLocation = 'London';
    console.log(`Loading default weather for: ${defaultLocation}`);
    
    // Set the input value
    setLocationInput(defaultLocation);
    
    // Trigger the form submission programmatically
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        if (UI_ELEMENTS.form) {
            UI_ELEMENTS.form.dispatchEvent(new Event('submit'));
        }
    }, 100);
}

/**
 * Refreshes the current weather data
 * 
 * Purpose:
 * - Allows re-fetching data for the same location
 * - Useful for getting updated weather conditions
 * - Can be called by a refresh button or timer
 */
function refreshWeather() {
    if (APP_STATE.lastLocation) {
        console.log('Refreshing weather data...');
        setLocationInput(APP_STATE.lastLocation);
        if (UI_ELEMENTS.form) {
            UI_ELEMENTS.form.dispatchEvent(new Event('submit'));
        }
    }
}

/**
 * Gets the current application state (for debugging)
 * 
 * @returns {Object} - Copy of current application state
 * 
 * Purpose:
 * - Useful for debugging and development
 * - Provides insight into app state
 * - Returns a copy to prevent external modification
 */
function getAppState() {
    return { ...APP_STATE };
}

// ===== APPLICATION STARTUP =====
/**
 * Wait for DOM to be ready before initializing
 * 
 * Purpose:
 * - Ensures all HTML elements exist before JavaScript runs
 * - Prevents errors from accessing elements that don't exist yet
 * - Standard practice for web applications
 */
if (document.readyState === 'loading') {
    // DOM is still loading, wait for it
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    // DOM is already ready, initialize immediately
    initializeApp();
}

// ===== GLOBAL ERROR HANDLER =====
/**
 * Global error handler for uncaught errors
 * 
 * Purpose:
 * - Catches any errors that slip through other handlers
 * - Prevents app from completely breaking
 * - Logs errors for debugging
 * - Shows user-friendly error message
 */
window.addEventListener('error', (event) => {
    console.error('Uncaught error:', event.error);
    displayError('An unexpected error occurred. Please refresh the page and try again.');
});

/**
 * Global handler for unhandled promise rejections
 * 
 * Purpose:
 * - Catches promise rejections that weren't caught with .catch()
 * - Prevents silent failures
 * - Provides fallback error handling
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    displayError('An unexpected error occurred. Please try again.');
});