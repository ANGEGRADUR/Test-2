const API_KEY = "b06bc020";
// Récuperer les éléments du HTML
const input = document.getElementById("search-input");          
const results = document.getElementById("search-results");      
const loadMoreBtn = document.getElementById("load-more-search"); 


// Texte du streamer
let query = "";

// La première page
let page = 1;


function displayMovies(movieList) {

    movieList.forEach(film => {

        // Image par défaut
        const poster = film.Poster !== "N/A"
            ? film.Poster
            : "https://via.placeholder.com/150x220?text=No+Image";

        // Création de la carte de film
        const card = document.createElement("div");
        card.classList.add("movie-card");

        // Contenu de la carte
        card.innerHTML = `
            <img src="${poster}" alt="${film.Title}">
            <h3>${film.Title}</h3>
            <a href="movie.html?id=${film.imdbID}">Voir détails</a>
        `;

        // Ajout de la carte dans la page
        results.appendChild(card);
    });
}


async function searchMovies(reset = false) {

    // Streamer qui tape au moins 3 lettres
    if (query.length < 3) {
        results.innerHTML = "";
        return;
    }

    // Lien de l’API avec le texte tapé + la page
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;

    // On appelle l’API
    const response = await fetch(url);
    const data = await response.json();

    // Si reset = true → nouvelle recherche → on efface l'ancienne
    if (reset) {
        results.innerHTML = "";
    }

    // Si aucun film trouvé
    if (!data.Search) {
        results.innerHTML = "<p>Aucun film trouvé.</p>";
        return;
    }

    // Affichage des films trouvés
    displayMovies(data.Search);
}





input.addEventListener("input", () => {

    query = input.value.trim(); // On récupère ce qu'elle écrit
    page = 1;                   // Nouvelle recherche

    searchMovies(true);         // Effacer et rechercher de nouveaux films
});





loadMoreBtn.addEventListener("click", () => {

    page++;                  // Passer à la page suivante
    searchMovies(false);     // On ajoute les films sans effacer
});
