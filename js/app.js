const movies = [
  { id: 1, title: "Inception", rating: 8.4, year: 2010 },
  { id: 2, title: "Interstellar", rating: 8.4, year: 2014 },
  { id: 3, title: "The Dark Knight", rating: 8.5, year: 2008 },
  { id: 4, title: "Parasite", rating: 8.5, year: 2019 },
  { id: 5, title: "The Matrix", rating: 8.2, year: 1999 },
  { id: 6, title: "Gladiator", rating: 8.2, year: 2000 },
  { id: 7, title: "Dune", rating: 7.8, year: 2021 },
  { id: 8, title: "Whiplash", rating: 8.4, year: 2014 },
];
const grid = document.getElementById("movie-grid");
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  const img = document.createElement("img");
  img.src =
    "https://placehold.co/300x450/16161d/e50914?text=" +
    encodeURIComponent(movie.title);
  img.alt = movie.title; 

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = movie.title;

  const rating = document.createElement("p");
  rating.className = "rating";
  rating.textContent = "★ " + movie.rating + " · " + movie.year;

  info.append(title, rating);
  card.append(img, info);
  return card;

} 
movies.forEach(function (movie) {
  grid.appendChild(createMovieCard(movie));
});