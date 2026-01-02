const gridContainer = document.querySelector('.grid-container');
const gridItems = document.querySelectorAll('.grid-item');
const outputs = document.querySelectorAll('.output');
const apiButtons = gridContainer.querySelectorAll('button');

// Function to fetch trending movies
async function getMovies() {
  try {
    const moviesOutput = document.getElementById('movies-output');
    // Simulating a real API response with popular movies
    const sampleMovies = [
      { title: 'The Matrix Reloaded', year: 2003, rating: 7.2 },
      { title: 'Inception', year: 2010, rating: 8.8 },
      { title: 'Interstellar', year: 2014, rating: 8.6 },
      { title: 'The Dark Knight', year: 2008, rating: 9.0 },
      { title: 'Pulp Fiction', year: 1994, rating: 8.9 }
    ];
    moviesOutput.innerHTML = sampleMovies.map(movie => `<p><strong>🎬 ${movie.title}</strong> (${movie.year}) ⭐ ${movie.rating}</p>`).join('');
  } catch (error) {
    document.getElementById('movies-output').innerHTML = '<p>Unable to load movies</p>';
  }
}

// Function to fetch random joke
async function getJoke() {
  try {
    const response = await fetch('https://v2.jokeapi.dev/joke/Any');
    const data = await response.json();
    const jokeOutput = document.getElementById('joke-output');
    if (data.setup) {
      jokeOutput.innerHTML = `<p>${data.setup}</p><p><strong>${data.delivery}</strong></p>`;
    } else {
      jokeOutput.innerHTML = `<p>${data.joke}</p>`;
    }
  } catch (error) {
    document.getElementById('joke-output').innerHTML = '<p>Error loading joke</p>';
  }
}

// Function to fetch visitor location
async function getWeather() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    const locationOutput = document.getElementById('Location-output');
    if (data.city) {
      locationOutput.innerHTML = `<p><strong>📍 ${data.city}, ${data.country_name}</strong></p><p>IP: ${data.ip}</p><p>Timezone: ${data.timezone}</p>`;
    } else {
      locationOutput.innerHTML = '<p>Unable to get location</p>';
    }
  } catch (error) {
    document.getElementById('Location-output').innerHTML = '<p>Error loading location</p>';
  }
}