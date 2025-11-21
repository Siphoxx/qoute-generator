// --- DOM Element Selection ---
const qoutes = document.getElementById("qoute-container");

let data = []; // Global array to hold the fetched quote data
const newQoutBtn = document.getElementById("new-qoute");
const twitterBtn = document.getElementById("twitter-btn");

let qouteAuthor = document.getElementById("authorText");
let theQoute = document.getElementById("quoteText");

const loader = document.getElementById("loader");

// --- Event Listeners ---
// The button calls the quote fetch function, forcing it to skip the cache (false)
newQoutBtn.addEventListener("click", () => fetchQuotesFromAPI(false));
twitterBtn.addEventListener("click", twitterBtnClick);

// --- Loader Functions ---

// Shows the loading spinner and hides the quote container

function loading() {
  loader.hidden = false;
  qoutes.hidden = true;
}

// Hides the loading spinner and shows the quote container
function complete() {
  qoutes.hidden = false;
  loader.hidden = true;
}

// --- Twitter Sharing Logic ---
// Constructs the URL to pre-fill a tweet with the current quote and author
function twitterBtnClick() {
  const quote = theQoute.innerText;
  const author = qouteAuthor.innerText;

  // Template string to build the Twitter Web Intent URL
  const tweetUrl = `https://twitter.com/intent/tweet?text=${quote} - ${author}`;

  // Opens the constructed URL in a new browser tab
  window.open(tweetUrl, "_blank");
}

// --- Main Fetching and Caching Logic ---
// Fetches quotes from the API or loads them from Local Storage
// 'useCache = true' by default allows initial page load to use cached data

async function fetchQuotesFromAPI(useCache = true) {
  loading();

  const storedQoutes = localStorage.getItem("quoteData"); // If useCache is true (initial load) AND we have stored data

  // 1. Local Storage Check (Cache Hit)
  if (useCache && storedQoutes) {
    data = JSON.parse(storedQoutes);

    const randomIndex = Math.floor(Math.random() * data.length);
    theQoute.innerText = data[randomIndex].content;
    qouteAuthor.innerText = data[randomIndex].author;

    complete();
    return; // Exit the function, no need to fetch
  } // Clear old data before fetching new data (important for the button click)

  // 2. API Fetch (Cache Miss or Forced Fetch)
  localStorage.removeItem("quoteData");
  const qouteString = "https://api.quotable.io/quotes/random?limit=3";

  try {
    const response = await fetch(qouteString);
    data = await response.json();
    localStorage.setItem("quoteData", JSON.stringify(data));

    // Display a random quote from the new batch
    const randomIndex = Math.floor(Math.random() * data.length);
    theQoute.innerText = data[randomIndex].content;

    qouteAuthor.innerText = data[randomIndex].author;
    complete();
  } catch (error) {
    // Critical: Ensure the loader turns off even if the fetch fails
    complete();
  }
}

// --- Initial App Load ---
async function loadInitialQuotes() {
  // This calls the main function, allowing it to use the cache (useCache defaults to true)
  await fetchQuotesFromAPI();
}

// Start the application process
loadInitialQuotes();
