# Simple Quote Generator💡

This is a dynamic web application that fetches random quotes from the Quotable API, displays them, and provides functionalities for instant sharing and efficient data caching.

## Key Features ✨

## Asynchronous Data Fetching: Retrieves fresh quotes from the Quotable API (api.quotable.io).

Intelligent Caching (Local Storage): The app checks local storage on initial load (loadInitialQuotes) to quickly display a quote, offering a fast experience for returning users and offline capability.

Forced Refresh: Clicking the "New Quote" button bypasses the cache, clears old data, and fetches a new batch of 3 quotes from the API, preventing the user from getting stuck cycling through old data.

Dynamic Twitter/X Sharing: Instantly generates a pre-filled tweet containing the current quote and author using the Twitter Web Intent URL structure.

Responsive Design: Uses simple CSS techniques to ensure the quote container and buttons look good on both desktop and mobile devices.

Robust Error Handling: Includes a mechanism to ensure the loading spinner is hidden even if the API fetch fails.

## Tech Stack 💻

Front-end: HTML, CSS

Logic: Vanilla JavaScript (ES6+)

API: Quotable API

## How to Use 🚀

Since this is a single-file application, usage is straightforward:

Clone the Repository (or save the files): Ensure you have the HTML and JavaScript code in your project directory.

Open index.html: Open the main HTML file in any modern web browser.

Generate Quote: Click the "New Quote" button to fetch a new quote from the API.

Share: Click the Twitter/X button to open a new tab with a pre-populated draft tweet.
