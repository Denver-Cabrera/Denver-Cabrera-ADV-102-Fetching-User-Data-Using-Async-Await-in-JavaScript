/**
 * User Data Fetcher Application
 * This application fetches user data from the JSONPlaceholder API
 * and displays Name, Email, and City information on the web page.
 * 
 * API Endpoint: https://jsonplaceholder.typicode.com/users
 */

// Configuration
const API_URL = 'https://jsonplaceholder.typicode.com/users';
const FETCH_BTN = document.getElementById('fetchBtn');
const USERS_CONTAINER = document.getElementById('usersContainer');
const ERROR_CONTAINER = document.getElementById('errorContainer');
const LOADING_INDICATOR = document.getElementById('loadingIndicator');

/**
 * Fetches user data from the JSONPlaceholder API using async/await
 * @returns {Promise<Array>} Array of user objects
 * @throws {Error} If the API request fails
 */
async function fetchUserData() {
    try {
        // Show loading indicator
        LOADING_INDICATOR.style.display = 'block';
        ERROR_CONTAINER.style.display = 'none';
        USERS_CONTAINER.innerHTML = '';

        // Fetch data from the API
        const response = await fetch(API_URL);

        // Check if the response is successful (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response
        const users = await response.json();

        // Hide loading indicator after successful fetch
        LOADING_INDICATOR.style.display = 'none';

        // Display the user data
        displayUsers(users);

        console.log('Successfully fetched user data:', users);

    } catch (error) {
        // Hide loading indicator
        LOADING_INDICATOR.style.display = 'none';

        // Display error message to the user
        displayError(error.message);

        // Log the error for debugging purposes
        console.error('Error fetching user data:', error);
    }
}

/**
 * Displays user information on the web page
 * Creates a card for each user showing Name, Email, and City
 * @param {Array} users - Array of user objects from the API
 */
function displayUsers(users) {
    // Clear any existing content
    USERS_CONTAINER.innerHTML = '';

    // Loop through each user and create a card
    users.forEach(user => {
        // Create user card element
        const userCard = document.createElement('div');
        userCard.className = 'user-card';

        // Extract user information
        const name = user.name || 'N/A';
        const email = user.email || 'N/A';
        const city = user.address?.city || 'N/A';

        // Populate card with user data
        userCard.innerHTML = `
            <div class="user-header">
                <h3>${escapeHtml(name)}</h3>
                <p class="user-id">User ID: ${user.id}</p>
            </div>
            <div class="user-content">
                <div class="user-info">
                    <strong>Email:</strong>
                    <p>${escapeHtml(email)}</p>
                </div>
                <div class="user-info">
                    <strong>City:</strong>
                    <p>${escapeHtml(city)}</p>
                </div>
            </div>
        `;

        // Add card to the container
        USERS_CONTAINER.appendChild(userCard);
    });

    // Display success message
    console.log(`Displayed ${users.length} users successfully`);
}

/**
 * Displays error message on the web page
 * @param {string} errorMessage - The error message to display
 */
function displayError(errorMessage) {
    ERROR_CONTAINER.innerHTML = `
        <strong>Error:</strong> ${escapeHtml(errorMessage)}
    `;
    ERROR_CONTAINER.style.display = 'block';
}

/**
 * Escapes HTML special characters to prevent XSS attacks
 * @param {string} text - The text to escape
 * @returns {string} Escaped text safe for HTML rendering
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Event listener for the fetch button
 * Triggers the fetchUserData function when clicked
 */
FETCH_BTN.addEventListener('click', fetchUserData);

// Optionally fetch data on page load
// Uncomment the line below to automatically fetch data when the page loads
// window.addEventListener('load', fetchUserData);
