# User Data Fetcher Application

A modern JavaScript application that fetches user data from the JSONPlaceholder API and displays it in a responsive web interface.

## Features

- **Async/Await**: Uses modern async/await syntax for handling asynchronous API requests
- **Error Handling**: Comprehensive try...catch error handling for robust operation
- **Responsive Design**: Fully responsive grid layout that works on all device sizes
- **Well-Commented**: Detailed comments explaining all code functionality
- **Security**: HTML escaping to prevent XSS attacks
- **User-Friendly Interface**: Clean, modern UI with loading and error states

## Project Structure

```
Project/
├── index.html          # Main HTML file
├── app.js             # JavaScript application logic
├── styles.css         # Styling and layout
└── README.md          # This file
```

## API Details

- **API Endpoint**: https://jsonplaceholder.typicode.com/users
- **Method**: GET
- **Data Fetched**: User Name, Email, and City

## How to Use

1. **Open the Application**:
   - Open `index.html` in a modern web browser

2. **Fetch User Data**:
   - Click the "Fetch Users" button
   - The application will fetch data from the JSONPlaceholder API

3. **View Results**:
   - User information is displayed in interactive cards
   - Each card shows:
     - User's Name
     - User's Email
     - User's City
     - User ID (bonus information)

## Code Highlights

### Async/Await Implementation

```javascript
async function fetchUserData() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        displayError(error.message);
    }
}
```

### Error Handling

- Checks HTTP response status
- Catches network errors
- Displays user-friendly error messages
- Logs errors to browser console for debugging

### Features

- **Loading Indicator**: Shows while data is being fetched
- **Error Container**: Displays errors in a styled format
- **XSS Protection**: Escapes HTML special characters
- **Grid Layout**: Responsive card grid that adapts to screen size

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Dependencies

- None! Pure vanilla JavaScript with no external dependencies

## Comments in Code

The JavaScript file (`app.js`) contains comprehensive JSDoc comments explaining:
- Function purposes
- Parameter descriptions
- Return types
- Error handling

## Testing

To test the application:

1. Open `index.html` in your browser
2. Click "Fetch Users" button
3. Verify that user data loads successfully
4. Check that Name, Email, and City are displayed correctly
5. Test error handling (try disconnecting internet to see error message)

## Author

Student Submission Project

## License

MIT License
