const API_KEY = "7c254c5d73c8b195202ddd07ac2df1a0";
const IMG_PREFIX = 'https://image.tmdb.org/t/p/w500';


const movieList = document.getElementById('movie-list');
const searchInput = document.getElementById('search');
const btnSearch = document.getElementById('btnSearch');
const messageElement = document.getElementById('message');

async function fetchMovies(query = "") {
    let url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR`;

    if (query.trim() !== "") {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}`;
    }

    try {
        showMessage("Carregando...");
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar dados da API.");
        }

        const data = await resposta.json();
        return data.results;
    } catch (erro) {
        showMessage("Não foi possível carregar os filmes. Tente novamente mais tarde.");
        return [];
    }
}


function createMovieCard(movie) {

    const col = document.createElement('div');
    col.classList.add('col');


    const posterPath = movie.poster_path
        ? `${IMG_PREFIX}${movie.poster_path}`
        : 'https://via.placeholder.com/500x750?text=Sem+Foto';


    const ano = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';


    const sinopse = movie.overview ? movie.overview.substring(0, 100) + '...' : 'Sem sinopse disponível.';


    col.innerHTML = `
        <div class="card h-100 bg-secondary text-white border-0 shadow">
            <img src="${posterPath}" class="card-img-top" alt="${movie.title}">
            <div class="card-body d-flex flex-column justify-content-between">
                <div>
                    <h5 class="card-title text-warning">${movie.title}</h5>
                    <p class="card-text mb-1"><small>Ano: ${ano}</small></p>
                    <p class="card-text mb-2"><small>Nota: ⭐ ${movie.vote_average.toFixed(1)}</small></p>
                    <p class="card-text text-light small">${sinopse}</p>
                </div>
            </div>
        </div>
    `;

    return col;
}

function renderMovies(movies) {
    movieList.innerHTML = "";
    showMessage("");

    if (movies.length === 0) {
        showMessage("Nenhum filme encontrado.");
        return;
    }

    movies.forEach(movie => {
        const card = createMovieCard(movie);
        movieList.appendChild(card);
    });
}

function showMessage(text) {
    messageElement.textContent = text;
}

function init() {

    fetchMovies().then(movies => renderMovies(movies));


    btnSearch.addEventListener('click', () => {
        const query = searchInput.value;
        fetchMovies(query).then(movies => renderMovies(movies));
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            fetchMovies(query).then(movies => renderMovies(movies));
        }
    });
}
init();