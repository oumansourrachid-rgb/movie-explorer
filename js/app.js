const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const grid = document.getElementById("movie-grid");

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const img = document.createElement("img");
  img.src = movie.poster_path
    ? IMAGE_BASE_URL + movie.poster_path
    : "https://placehold.co/300x450/16161d/e50914?text=" +
      encodeURIComponent(movie.title);
  img.alt = movie.title;

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = movie.title;

  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const rating = document.createElement("p");
  rating.className = "rating";
   const score = movie.vote_average > 0 ? movie.vote_average.toFixed(1) : "N/A";
  rating.textContent = "★ " + score + " · " + year;

  info.append(title, rating);
  card.append(img, info);
  return card;
}

async function loadMovies() {
  try {
    const response = await fetch("/api/movies.php");

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();

    data.results.forEach(function (movie) {
      grid.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    grid.textContent = "Could not load movies. Please try again later.";
  }
}

loadMovies();