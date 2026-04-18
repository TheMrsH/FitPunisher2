// Random Joke Generator using JokeAPI

const getJokeBtn = document.getElementById('get-joke-btn');
const copyBtn = document.getElementById('copy-btn');
const jokeText = document.getElementById('joke-text');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

// API endpoint
const JOKE_API_URL = 'https://v2.jokeapi.dev/joke/Any';

// Function to fetch a random joke
async function fetchJoke() {
    try {
        // Show loading state
        loading.style.display = 'block';
        errorMessage.style.display = 'none';
        getJokeBtn.disabled = true;
        copyBtn.disabled = true;

        // Fetch joke from API
        const response = await fetch(JOKE_API_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch joke');
        }

        const data = await response.json();

        // Handle both single-part and two-part jokes
        let joke = '';
        if (data.type === 'single') {
            joke = data.joke;
        } else if (data.type === 'twopart') {
            joke = `${data.setup}\n\n${data.delivery}`;
        }

        // Display joke
        jokeText.textContent = joke;
        loading.style.display = 'none';
        getJokeBtn.disabled = false;
        copyBtn.disabled = false;

    } catch (error) {
        console.error('Error:', error);
        errorMessage.textContent = 'Oops! Could not fetch a joke. Please try again.';
        errorMessage.style.display = 'block';
        loading.style.display = 'none';
        getJokeBtn.disabled = false;
        copyBtn.disabled = false;
    }
}

// Function to copy joke to clipboard
function copyJoke() {
    const text = jokeText.textContent;
    if (text === 'Click "Get Joke" to start!') {
        alert('Get a joke first!');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(() => {
        alert('Failed to copy joke');
    });
}

// Event listeners
getJokeBtn.addEventListener('click', fetchJoke);
copyBtn.addEventListener('click', copyJoke);

// Fetch joke on page load
fetchJoke();