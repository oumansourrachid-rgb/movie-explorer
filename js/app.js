const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const grid = document.getElementById("movie-grid");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const sectionTitle = document.getElementById("section-title");
const tabButtons = document.querySelectorAll(".tab-btn");

const modal = document.getElementById("media-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalPoster = document.getElementById("modal-poster");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalOverview = document.getElementById("modal-overview");

let currentType = "movie";

function openModal(item) {
  const itemTitle = item.title || item.name || "Untitled";
  const rawDate = item.release_date || item.first_air_date || "";
  const year = rawDate ? rawDate.slice(0, 4) : "N/A";
  const score = item.vote_average > 0 ? item.vote_average.toFixed(1) : "N/A";
  const mediaLabel = currentType === "tv" ? "TV Show" : "Movie";

  modalPoster.src = item.poster_path
    ? IMAGE_BASE_URL + item.poster_path
    : "https://placehold.co/300x450/16161d/e50914?text=" +
      encodeURIComponent(itemTitle);
  modalPoster.alt = itemTitle;

  modalTitle.textContent = itemTitle;
  modalMeta.textContent = `★ ${score} · ${year} · ${mediaLabel}`;
  modalOverview.textContent =
    item.overview && item.overview.trim() !== ""
      ? item.overview
      : "No overview available.";

  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

function createMediaCard(item) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const itemTitle = item.title || item.name || "Untitled";
  const rawDate = item.release_date || item.first_air_date || "";

  const img = document.createElement("img");
  img.src = item.poster_path
    ? IMAGE_BASE_URL + item.poster_path
    : "https://placehold.co/300x450/16161d/e50914?text=" +
      encodeURIComponent(itemTitle);
  img.alt = itemTitle;

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = itemTitle;

  const year = rawDate ? rawDate.slice(0, 4) : "N/A";
  const rating = document.createElement("p");
  rating.className = "rating";
  const score = item.vote_average > 0 ? item.vote_average.toFixed(1) : "N/A";
  rating.textContent = "★ " + score + " · " + year;

  info.append(title, rating);
  card.append(img, info);

  card.addEventListener("click", function () {
    openModal(item);
  });

  return card;
}

async function loadMedia(query = "") {
  grid.innerHTML = "";

  const trimmedQuery = query.trim();
  const params = new URLSearchParams({ type: currentType });

  if (trimmedQuery) {
    params.set("q", trimmedQuery);
  }

  const endpoint = "api/movies.php?" + params.toString();
  const label = currentType === "tv" ? "TV shows" : "movies";

  sectionTitle.textContent = trimmedQuery
    ? `Search ${label} for "${trimmedQuery}"`
    : `Trending ${label}`;

  try {
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      grid.textContent = `No ${label} found.`;
      return;
    }

    data.results.forEach(function (item) {
      grid.appendChild(createMediaCard(item));
    });
  } catch (error) {
    grid.textContent = `Could not load ${label}. Please try again later.`;
  }
}

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    tabButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    currentType = button.dataset.type;
    loadMedia(searchInput.value);
  });
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  loadMedia(searchInput.value);
});

loadMedia();