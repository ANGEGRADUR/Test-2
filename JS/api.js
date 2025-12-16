const API_KEY = "b06bc020";
const BASE_URL = "https://www.omdbapi.com/";

let page = 1;
let query = "batman";

const moviesContainer = document.getElementById("movies");
const loadMoreBtn = document.getElementById("load-more");

function loadMovies() {
  fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`)
    .then(res => res.json())
    .then(data => {
      if (!data.Search) return;

      data.Search.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
          <img src="${movie.Poster !== "N/A" ? movie.Poster : "assets/img/no-image.png"}">
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
        `;

        moviesContainer.appendChild(movieCard);
      });

      page++;
    });
}

loadMoreBtn.addEventListener("click", loadMovies);
loadMovies();
